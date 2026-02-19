from services.notification_service import NotificationService
import os
from dotenv import load_dotenv

load_dotenv()

def test_email():
    service = NotificationService()
    print(f"API Key present: {bool(service.resend_api_key)}")
    print(f"From Email: {service.from_email}")
    
    # Use the email we found in the DB
    to_email = "shivam07unj@gmail.com" 
    print(f"Attempting to send to: {to_email}")
    
    success = service._send_email(to_email, "This is a test message from the debugger.")
    print(f"Send success: {success}")

if __name__ == "__main__":
    test_email()
