from rest_framework.views import exception_handler
from api.responses import api_response
from rest_framework.exceptions import ValidationError, APIException

def custom_exception_handler(exc, context):
    """
    Global DRF exception handler.
    Formats errors in a consistent API response style.
    """
    response = exception_handler(exc, context)

    if response is not None:
        if isinstance(exc, ValidationError):
            error_content = exc.detail
        else:
            error_content = getattr(exc, 'detail', str(exc))

        return api_response(
            success=False,
            message="There was an error with your request.",
            error=error_content,
            status_code=response.status_code
        )

    print(str(exc))
    # Fallback for non-DRF exceptions
    return api_response(
        success=False,
        message="Internal server error.",
        error=str(exc),
        status_code=500
    )
