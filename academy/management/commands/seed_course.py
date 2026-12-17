import json
from pathlib import Path

from django.core.management.base import BaseCommand

from academy.models import Course, Lesson


class Command(BaseCommand):
    help = 'PYMASTERS kursining 42 ta dars qatorini bazaga yuklaydi.'

    def handle(self, *args, **options):
        title_source = Path(__file__).resolve().parents[3] / 'static' / 'js' / 'data' / 'main.data.js'
        text = title_source.read_text(encoding='utf-8')
        start = text.find('[')
        end = text.find('];', start)
        titles = json.loads(text[start:end + 1])

        course, _ = Course.objects.get_or_create(
            title='Python Master Kursi',
            defaults={'description': '42 darslik amaliy Python kursi.'},
        )
        created = 0
        for order, title in enumerate(titles):
            lesson, was_created = Lesson.objects.get_or_create(
                course=course,
                order=order,
                defaults={'title': title, 'content': '', 'is_published': True},
            )
            if not was_created and lesson.title != title:
                lesson.title = title
                lesson.save(update_fields=['title'])
            created += int(was_created)

        self.stdout.write(self.style.SUCCESS(
            f'Kurs tayyor: {len(titles)} dars, {created} tasi yangi.'
        ))
