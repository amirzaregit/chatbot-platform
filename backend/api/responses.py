from rest_framework.response import Response
from rest_framework import status
from typing import Any, Optional

def api_response(
    data: Optional[Any] = None,
    success: bool = True,
    message: str = "",
    error: Optional[Any] = None,
    status_code: int = status.HTTP_200_OK
) -> Response:
    """
    Standard API response
    - data: the payload
    - success: boolean
    - message: optional string
    - status_code: HTTP status
    """
    return Response(
        {
            "success": success,
            "data": data,
            "message": message,
            "error": error
        },
        status=status_code
    )
