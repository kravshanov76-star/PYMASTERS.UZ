from django.contrib import admin

from .models import Profile


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'role', 'is_vip', 'xp', 'is_banned')
    list_filter = ('role', 'is_vip', 'is_banned')
    search_fields = ('user__username', 'notes')

# Register your models here.
