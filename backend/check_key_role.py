import jwt
import os
from dotenv import load_dotenv

load_dotenv()

key = os.getenv("SUPABASE_KEY")
try:
    decoded = jwt.decode(key, options={"verify_signature": False})
    print(f"Role: {decoded.get('role')}")
except Exception as e:
    print(f"Error decoding JWT: {e}")
