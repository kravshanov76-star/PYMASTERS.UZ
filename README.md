# PYMASTERS.UZ

Django loyihasini lokal ishga tushirish:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_course
python manage.py createsuperuser
python manage.py runserver
```

Sayt `http://127.0.0.1:8000/` manzilida, boshqaruv paneli esa
`http://127.0.0.1:8000/admin/` manzilida ochiladi.

CSS, JavaScript va kursning brauzer assetlari `static/` ichida. Yuklangan
avatar va sertifikat fayllari `media/` ichida saqlanadi. Lokal SQLite bazasi
`db.sqlite3` nomi bilan yaratiladi va Git'ga kiritilmaydi.

Production muhitida `DJANGO_DEBUG=false`, `DJANGO_SECRET_KEY` va
`DJANGO_ALLOWED_HOSTS` environment o'zgaruvchilarini belgilang. Deploy oldidan
`python manage.py collectstatic` buyrug'ini bajaring.
