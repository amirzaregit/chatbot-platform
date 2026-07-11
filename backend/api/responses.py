from typing import Any, Optional

from rest_framework import status
from rest_framework.response import Response


def api_response(
    data: Optional[Any] = None,
    success: bool = True,
    message: str = "",
    error: Optional[Any] = None,
    status_code: int = status.HTTP_200_OK,
) -> Response:
    """
    Standardized API response format for all endpoints.

    Parameters:
    - data: the main payload to return (if any)
    - success: boolean indicating request outcome
    - message: optional human-readable message
    - error: optional detailed error information
    - status_code: HTTP status code for the response

    Returns:
        DRF Response object with consistent structure.
    """
    return Response(
        {
            "success": success,
            "data": data,
            "message": message,
            "error": error,
            "status": status_code
        },
        status=status_code,
    )
