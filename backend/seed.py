import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth.models import User
from hospital.models import Department, Doctor

def seed():
    print("Seeding database...")
    
    if not User.objects.filter(username='admin').exists():
        admin_user = User.objects.create_superuser(
            username='admin',
            email='admin@hospital.com',
            password='adminpass123',
            first_name='Admin',
            last_name='Staff'
        )
        print("Admin user created: admin / adminpass123")
    else:
        print("Admin user already exists")

    departments_data = [
        {"name": "General Medicine", "description": "Comprehensive primary healthcare for adults.", "icon": "Activity"},
        {"name": "Cardiology", "description": "Specialized care for heart health and cardiovascular systems.", "icon": "Heart"},
        {"name": "Pediatrics", "description": "Medical care for infants, children, and adolescents.", "icon": "Baby"},
        {"name": "Orthopedics", "description": "Treatment of musculoskeletal system, bones, and joints.", "icon": "Bone"},
    ]

    departments = {}
    for dept_info in departments_data:
        dept, created = Department.objects.get_or_create(
            name=dept_info["name"],
            defaults={"description": dept_info["description"], "icon": dept_info["icon"]}
        )
        departments[dept.name] = dept
        if created:
            print(f"Created Department: {dept.name}")
        else:
            print(f"Department {dept.name} already exists")

    doctors_data = [
        {
            "name": "Sarah Jenkins",
            "specialty": "Primary Care Physician",
            "department": departments["General Medicine"],
            "availability": "Mon-Fri: 9:00 AM - 5:00 PM",
            "email": "s.jenkins@hospital.com",
            "phone": "+1 (555) 019-2831",
            "photo_url": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"
        },
        {
            "name": "Robert Chen",
            "specialty": "Cardiologist",
            "department": departments["Cardiology"],
            "availability": "Mon-Wed: 10:00 AM - 4:00 PM",
            "email": "r.chen@hospital.com",
            "phone": "+1 (555) 019-2832",
            "photo_url": "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80"
        },
        {
            "name": "Emily Taylor",
            "specialty": "Pediatrician",
            "department": departments["Pediatrics"],
            "availability": "Tue-Thu: 8:00 AM - 2:00 PM",
            "email": "e.taylor@hospital.com",
            "phone": "+1 (555) 019-2833",
            "photo_url": "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=400&q=80"
        },
        {
            "name": "Marcus Vance",
            "specialty": "Orthopedic Surgeon",
            "department": departments["Orthopedics"],
            "availability": "Wed-Fri: 9:00 AM - 3:00 PM",
            "email": "m.vance@hospital.com",
            "phone": "+1 (555) 019-2834",
            "photo_url": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80"
        }
    ]

    for doc_info in doctors_data:
        doc, created = Doctor.objects.get_or_create(
            name=doc_info["name"],
            defaults={
                "specialty": doc_info["specialty"],
                "department": doc_info["department"],
                "availability": doc_info["availability"],
                "email": doc_info["email"],
                "phone": doc_info["phone"],
                "photo_url": doc_info["photo_url"]
            }
        )
        if created:
            print(f"Created Doctor: Dr. {doc.name}")
        else:
            print(f"Doctor Dr. {doc.name} already exists")

    print("Seeding completed successfully!")

if __name__ == '__main__':
    seed()
