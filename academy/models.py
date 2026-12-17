from django.conf import settings
from django.db import models


class Course(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_published = models.BooleanField(default=True)

    def __str__(self):
        return self.title


class Lesson(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='lessons')
    order = models.PositiveSmallIntegerField()
    title = models.CharField(max_length=200)
    content = models.TextField(blank=True)
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        unique_together = [('course', 'order')]

    def __str__(self):
        return f'{self.order:02d} {self.title}'


class Question(models.Model):
    class Kind(models.TextChoices):
        MINI = 'mini', 'Mini test'
        FINAL = 'final', 'Yakuniy test'

    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='questions')
    kind = models.CharField(max_length=10, choices=Kind.choices)
    prompt = models.CharField(max_length=500)
    options = models.JSONField(default=list)
    answer_index = models.PositiveSmallIntegerField(default=0)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['kind', 'order']

    def __str__(self):
        return f'{self.lesson.title}: {self.prompt[:50]}'


class UserProgress(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='lesson_progress')
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='user_progress')
    is_unlocked = models.BooleanField(default=False)
    is_completed = models.BooleanField(default=False)
    final_passed = models.BooleanField(default=False)
    battle_won = models.BooleanField(default=False)
    fail_count = models.PositiveSmallIntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = [('user', 'lesson')]


class Battle(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='battles')
    title = models.CharField(max_length=200)
    description = models.TextField()
    starter_code = models.TextField(blank=True)
    bot_code = models.TextField()
    expected_output = models.CharField(max_length=500)
    time_limit = models.PositiveSmallIntegerField(default=120)
    xp_reward = models.PositiveSmallIntegerField(default=50)

    def __str__(self):
        return self.title
