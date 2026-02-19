from services.database import supabase
import sys

try:
    res = supabase.table("users").select("id, email").limit(5).execute()
    if res.data:
        for u in res.data:
            print(f"ID: {u['id']}, Email: {u['email']}")
    else:
        print("No users found.")
except Exception as e:
    print(f"Error: {e}")
