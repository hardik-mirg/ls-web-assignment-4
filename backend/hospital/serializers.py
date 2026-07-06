from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Department, Doctor, Appointment

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password', 'first_name', 'last_name', 'is_staff')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
        )
        return user

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'

class DoctorSerializer(serializers.ModelSerializer):
    department_name = serializers.ReadOnlyField(source='department.name')

    class Meta:
        model = Doctor
        fields = '__all__'

class AppointmentSerializer(serializers.ModelSerializer):
    doctor_name = serializers.ReadOnlyField(source='doctor.name')
    doctor_specialty = serializers.ReadOnlyField(source='doctor.specialty')
    department_name = serializers.ReadOnlyField(source='doctor.department.name')

    class Meta:
        model = Appointment
        fields = '__all__'
        read_only_fields = ('user', 'status')

    def validate(self, data):
        doctor = data.get('doctor')
        date = data.get('date')
        time_slot = data.get('time_slot')

        existing_query = Appointment.objects.filter(doctor=doctor, date=date, time_slot=time_slot)
        if self.instance:
            existing_query = existing_query.exclude(pk=self.instance.pk)

        if existing_query.exists():
            raise serializers.ValidationError({
                "time_slot": "This time slot is already booked for this doctor. Please choose a different slot or date."
            })
        return data
