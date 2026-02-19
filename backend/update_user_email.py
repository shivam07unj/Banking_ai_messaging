from services.database import supabase
import sys

user_id = "b2e98ead-2d90-4fa5-8887-da7b140092e0"
new_email = "shivam07unj@gmail.com"

try:
    print(f"Updating user {user_id} email to {new_email}...")
    res = supabase.table("users").update({"email": new_email}).eq("id", user_id).execute()
    if res.data:
        print(f"Success! Updated email: {res.data[0]['email']}")
    else:
        print("Failed to update user. User not found or RLS blocked.")
except Exception as e:
    print(f"Error: {e}")
