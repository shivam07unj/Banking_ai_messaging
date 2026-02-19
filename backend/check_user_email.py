from services.database import supabase
import sys

user_id = "b2e98ead-2d90-4fa5-8887-da7b140092e0"
try:
    res = supabase.table("users").select("email").eq("id", user_id).execute()
    if res.data:
        print(f"User Email: {res.data[0]['email']}")
    else:
        print("User not found")
except Exception as e:
    print(f"Error: {e}")
