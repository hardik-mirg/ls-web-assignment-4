from django.db import models
from django.contrib.auth.models import User

class Department(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=50, blank=True, help_text="Lucide icon name")

    def __str__(self):
        return self.name

class Doctor(models.Model):
    name = models.CharField(max_length=100)
    specialty = models.CharField(max_length=150)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='doctors')
    availability = models.CharField(max_length=200, help_text="e.g., Mon-Fri: 9:00 AM - 5:00 PM")
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    photo_url = models.URLField(max_length=500, blank=True, help_text="Unsplash or dynamic image URL")

    def __str__(self):
        return f"Dr. {self.name} - {self.specialty}"

class Appointment(models.Model):
    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('CONFIRMED', 'Confirmed'),
        ('CANCELLED', 'Cancelled'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='appointments', null=True, blank=True)
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='appointments')
    patient_name = models.CharField(max_length=100)
    patient_email = models.EmailField()
    patient_phone = models.CharField(max_length=20)
    date = models.DateField()
    time_slot = models.CharField(max_length=50, help_text="e.g., 09:30 AM")
    reason = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['date', 'time_slot']
        unique_together = ('doctor', 'date', 'time_slot')

    def __str__(self):
        return f"{self.patient_name} with {self.doctor.name} on {self.date} at {self.time_slot}"
