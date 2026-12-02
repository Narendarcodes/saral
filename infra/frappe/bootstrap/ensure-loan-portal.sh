#!/usr/bin/env bash
# After (re)creating the Frappe containers, restore the pieces that live outside the sites volume:
#   1. the editable-install .pth for loan_advisory_portal,
#   2. the portal's built assets inside the frontend container, and
#   3. the /api/copilotkit route in the frontend nginx (points at the CopilotKit gateway on :4000).
set -euo pipefail
BACKEND=${BACKEND:-saral_gnani-backend-1}
FRONTEND=${FRONTEND:-saral_gnani-frontend-1}

docker exec "$BACKEND" bash -c "echo /home/frappe/frappe-bench/apps/loan_advisory_portal > /home/frappe/frappe-bench/env/lib/python3.14/site-packages/loan_advisory_portal.pth"

docker exec "$FRONTEND" bash -c "rm -rf /home/frappe/frappe-bench/assets/loan_advisory_portal"
docker exec "$BACKEND" bash -c "cd /home/frappe/frappe-bench/apps/loan_advisory_portal/loan_advisory_portal && tar cf - public" \
  | docker exec -i "$FRONTEND" bash -c "tar xf - -C /tmp && cp -r /tmp/public /home/frappe/frappe-bench/assets/loan_advisory_portal"

docker exec -i -u root "$FRONTEND" python3 - <<'PYEOF'
from pathlib import Path
p = Path('/etc/nginx/conf.d/frappe.conf')
s = p.read_text()
if 'copilotkit' not in s:
    block = (
        chr(9) + 'location /api/copilotkit {' + chr(10)
        + chr(9)*2 + 'proxy_pass http://172.18.0.1:4000;' + chr(10)
        + chr(9)*2 + 'proxy_http_version 1.1;' + chr(10)
        + chr(9)*2 + 'proxy_set_header Host $host;' + chr(10)
        + chr(9)*2 + 'proxy_buffering off;' + chr(10)
        + chr(9)*2 + 'proxy_read_timeout 300;' + chr(10)
        + chr(9) + '}' + chr(10) + chr(10)
    )
    anchor = chr(9) + 'location /socket.io {'
    assert anchor in s
    p.write_text(s.replace(anchor, block + anchor))
    print('copilotkit route added')
else:
    print('copilotkit route present')
PYEOF

echo "ensure complete"

# 4. The agent's read identity: the chat dies with 403 on evidence reads if this user loses the
#    Agent Integration role (a site rebuild re-creates users from the seed, which omits it).
#    Re-assert it idempotently after any container/site rebuild.
docker exec -i "$BACKEND" bash -c 'cat > /home/frappe/frappe-bench/apps/loan_advisory_portal/loan_advisory_portal/_ensure_agent_role.py' <<'PYEOF'
import frappe

def ensure():
    user = "agent.service@example.invalid"
    if frappe.db.exists("Has Role", {"parent": user, "role": "Agent Integration"}):
        print("agent role ok")
        return
    doc = frappe.get_doc("User", user)
    doc.append("roles", {"role": "Agent Integration"})
    doc.flags.ignore_permissions = True
    doc.save()
    frappe.db.commit()
    print("agent role fixed")
PYEOF
SITE=${SITE:-$(docker exec "$BACKEND" bash -c 'cat /home/frappe/frappe-bench/sites/currentsite.txt 2>/dev/null | head -1; ls /home/frappe/frappe-bench/sites/*/site_config.json 2>/dev/null | sed "s|.*/sites/||;s|/site_config.json||" | head -1')}
[ -n "$SITE" ] || { echo 'no site name found; set SITE='; exit 1; }
docker exec "$BACKEND" bench --site "$SITE" execute loan_advisory_portal._ensure_agent_role.ensure
docker exec "$BACKEND" bash -c 'rm -f /home/frappe/frappe-bench/apps/loan_advisory_portal/loan_advisory_portal/_ensure_agent_role.py'
