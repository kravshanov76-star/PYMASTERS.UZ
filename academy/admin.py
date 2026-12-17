from django.contrib import admin

from .models import Battle, Course, Lesson, Question, UserProgress


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'is_published')
    list_filter = ('is_published',)


@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ('course', 'order', 'title', 'is_published')
    list_filter = ('course', 'is_published')
    search_fields = ('title', 'content')


@admin.register(Question)
class QuestionAdmin(admin.ModelAdmin):
    list_display = ('lesson', 'kind', 'prompt', 'answer_index', 'order')
    list_filter = ('kind',)


@admin.register(UserProgress)
class UserProgressAdmin(admin.ModelAdmin):
    list_display = ('user', 'lesson', 'is_unlocked', 'is_completed', 'final_passed', 'battle_won')
    list_filter = ('is_completed', 'final_passed', 'battle_won')


@admin.register(Battle)
class BattleAdmin(admin.ModelAdmin):
    list_display = ('lesson', 'title', 'time_limit', 'xp_reward')

# Register your models here.
