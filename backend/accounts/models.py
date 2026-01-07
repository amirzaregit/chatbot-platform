from django.db import models
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from django.db import models
from .managers import UserManager


class User(AbstractBaseUser, PermissionsMixin):
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    date_joined = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = UserManager()

    def __str__(self):
        return self.email
    
class Otp(models.Model):
    email = models.CharField(unique=True, max_length=150, null=False, blank=False)
    otp_code = models.CharField(max_length=6, null=True)
    otp_expiration = models.DateTimeField(null=True)
    
    def __str__(self):
        return self.email
