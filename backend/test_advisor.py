import sys
from app.services.advisory import AdvisoryService
from app.data.store import get_store

store = get_store()
store.load()
svc = AdvisoryService()
res = svc.answer("Where should I sell my onion crop?")
print(res)
