import json

from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.views.decorators.http import require_POST

from .models import Profile


def ensure_profile(user):
    profile, _ = Profile.objects.get_or_create(user=user)
    return profile


def home(request):
    profile = ensure_profile(request.user) if request.user.is_authenticated else None
    return render(request, 'pymasters/index.html', {
        'django_session': {
            'authenticated': request.user.is_authenticated,
            'username': request.user.username if request.user.is_authenticated else '',
            'is_staff': request.user.is_staff,
            'role': profile.role if profile else '',
        }
    })


@require_POST
def login_view(request):
    try:
        data = json.loads(request.body or '{}')
    except json.JSONDecodeError:
        data = request.POST

    username = str(data.get('username', '')).strip()
    password = str(data.get('password', '')).strip()
    if len(username) < 2 or len(password) < 4:
        return JsonResponse({
            'ok': False,
            'error': "Login kamida 2, parol kamida 4 belgidan iborat bo'lishi kerak.",
        }, status=400)

    user = authenticate(request, username=username, password=password)
    if user is None:
        if User.objects.filter(username=username).exists():
            return JsonResponse({'ok': False, 'error': 'Parol noto‘g‘ri.'}, status=401)
        user = User.objects.create_user(username=username, password=password)

    profile = ensure_profile(user)
    if profile.is_banned:
        return JsonResponse({'ok': False, 'error': 'Hisobingiz bloklangan.'}, status=403)

    login(request, user)
    ensure_profile(user)
    return JsonResponse({
        'ok': True,
        'username': user.username,
        'is_staff': user.is_staff,
    })


def logout_view(request):
    logout(request)
    return redirect('home')


def session_api(request):
    profile = ensure_profile(request.user) if request.user.is_authenticated else None
    return JsonResponse({
        'authenticated': request.user.is_authenticated,
        'username': request.user.username if request.user.is_authenticated else '',
        'is_staff': request.user.is_staff,
        'role': profile.role if profile else '',
    })
