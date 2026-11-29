#!/usr/bin/env bash
# After (re)creating the Frappe containers, restore the pieces that live outside the sites volume:
#   1. the editable-install .pth for loan_advisory_portal (the backend image ships without it), and
#   2. the portal's built assets inside the frontend container (its image knows nothing of this app).
# Usage: bash infra/frappe/bootstrap/ensure-loan-portal.sh
set -euo pipefail
BACKEND=${BACKEND:-saral_gnani-backend-1}
FRONTEND=${FRONTEND:-saral_gnani-frontend-1}
APP=/home/frappe/frappe-bench/apps/loan_advisory_portal

docker exec "$BACKEND" bash -c "echo $APP > /home/frappe/frappe-bench/env/lib/python3.14/site-packages/loan_advisory_portal.pth"

docker exec "$FRONTEND" bash -c "rm -rf /home/frappe/frappe-bench/assets/loan_advisory_portal"
docker exec "$BACKEND" bash -c "cd $APP/loan_advisory_portal && tar cf - public" \
  | docker exec -i "$FRONTEND" bash -c "tar xf - -C /tmp && cp -r /tmp/public /home/frappe/frappe-bench/assets/loan_advisory_portal"

docker restart "$BACKEND"
echo "loan_advisory_portal restored in $BACKEND and $FRONTEND"
