# sites/services.py
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.conf import settings

def send_invitation_email(invitation):
    """
    Sends an e-mail that contains the “Accept Invitation” link.
    """
    accept_url = (
        f"{settings.BASE_FRONTEND_URL}/accept-invitation/"
        f"{invitation.invitation_token}"
    )
    context = {
        "org_name": invitation.organization.name,
        "inviter": invitation.invited_by.full_name,
        "accept_url": accept_url,
        "role": invitation.default_role.capitalize(),
        "expires": invitation.expires_at.strftime('%d %b %Y %H:%M UTC'),
    }

    # Plain-text fallback
    text_body = (
        f"{context['inviter']} has invited you to join {context['org_name']} "
        f"on AutoSiteAI.\n\n"
        f"Role  : {context['role']}\n"
        f"Expires: {context['expires']}\n\n"
        f"Click the link below to accept:\n{accept_url}\n\n"
        "If you were not expecting this, simply ignore this e-mail."
    )

    # HTML (optional; will fall back to plain text if template missing)
    try:
        html_body = render_to_string(
            "emails/invitation_email.html",  # create this template (step 4)
            context
        )
    except Exception:
        html_body = None

    email = EmailMultiAlternatives(
        subject=f"You're invited to {context['org_name']} on AutoSiteAI",
        body=text_body,
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[invitation.email],
    )
    if html_body:
        email.attach_alternative(html_body, "text/html")
    email.send(fail_silently=False)
