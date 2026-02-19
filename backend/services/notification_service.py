import os
import requests
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class NotificationService:
    """Service for sending notifications via various channels"""

    def __init__(self):
        self.resend_api_key = os.getenv("RESEND_API_KEY")
        self.from_email = os.getenv("RESEND_FROM_EMAIL", "onboarding@resend.dev")

    def send_notification(
        self,
        user_id: str,
        message: str,
        channel: str,
        contact_info: dict
    ) -> bool:
        """
        Send a notification to the user via their preferred channel.

        Args:
            user_id: User identifier
            message: The message content to send
            channel: Preferred channel ('email', 'whatsapp', 'sms')
            contact_info: Dictionary containing 'email' and 'phone'

        Returns:
            bool: True if sent successfully (or logged), False otherwise
        """
        channel = channel.lower() if channel else "web"

        if channel == "email":
            return self._send_email(contact_info.get("email"), message)
        
        elif channel in ["whatsapp", "sms"]:
            # For now, we simulate SMS/WhatsApp by logging
            phone = contact_info.get("phone")
            if not phone:
                logger.warning(f"No phone number found for user {user_id} (channel: {channel})")
                return False
            
            logger.info(f"[NOTIFICATION] Sending {channel} to {phone}: {message}")
            return True
            
        else:
            # Default/Web channel - no external notification needed, just logging
            logger.info(f"[NOTIFICATION] Channel is '{channel}', skipping external send.")
            return True

    def _send_email(self, to_email: str, message: str) -> bool:
        """Send email using Resend API"""
        if not to_email:
            logger.warning("No email address provided for email notification")
            return False

        if not self.resend_api_key:
            logger.error("RESEND_API_KEY is not set in environment variables")
            return False

        try:
            response = requests.post(
                "https://api.resend.com/emails",
                headers={
                    "Authorization": f"Bearer {self.resend_api_key}",
                    "Content-Type": "application/json"
                },
                json={
                    "from": self.from_email,
                    "to": to_email,
                    "subject": "Personalized Offer for You",
                    "html": f"<p>{message}</p>"
                }
            )

            if response.status_code in [200, 201, 202]:
                logger.info(f"[NOTIFICATION] Email sent successfully to {to_email}. Response: {response.text}")
                return True
            else:
                logger.error(f"[NOTIFICATION] Failed to send email. Status: {response.status_code}, Body: {response.text}")
                return False

        except Exception as e:
            logger.error(f"[NOTIFICATION] Email sending error: {e}")
            return False
