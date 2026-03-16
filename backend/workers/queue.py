import redis
from rq import Queue
from backend.core.config import settings

redis_conn = redis.from_url(settings.redis_url)
document_queue = Queue("documents", connection=redis_conn)
