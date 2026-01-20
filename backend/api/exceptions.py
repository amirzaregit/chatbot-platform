from rest_framework.exceptions import APIException, ValidationError
from rest_framework.views import exception_handler

from api.responses import api_response


def custom_exception_handler(exc, context):
    """
    Global DRF exception handler.

    Ensures all errors are returned using a unified API response
    structure, regardless of the exception source.
    """
    response = exception_handler(exc, context)

    if response is not None:
        # Preserve detailed validation errors when available
        if isinstance(exc, ValidationError):
            error_content = exc.detail
        else:
            error_content = getattr(exc, "detail", str(exc))

        return api_response(
            success=False,
            message="There was an error with your request.",
            error=error_content,
            status_code=response.status_code,
        )

    # Fallback for non-DRF or unhandled exceptions
    print(str(exc))

    return api_response(
        success=False,
        message="Internal server error.",
        error=str(exc),
        status_code=500,
    )
