from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Register
from .serializers import RegisterSerializer
from datetime import date
from datetime import date, timedelta


@api_view(['GET'])
def get_users(request):
    users = Register.objects.all()
    serializer = RegisterSerializer(users, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def create_user(request):
    data = request.data

    # 🔥 DOB → AGE auto calculate (backend safety)
    dob = data.get('dob')
    if dob:
        try:
            dob_date = date.fromisoformat(dob)
            today = date.today()
            age = today.year - dob_date.year - (
                (today.month, today.day) < (dob_date.month, dob_date.day)
            )
            data['age'] = age
        except:
            return Response({"error": "Invalid DOB format"}, status=status.HTTP_400_BAD_REQUEST)

    serializer = RegisterSerializer(data=data)

    if serializer.is_valid():

        # 🔥 donor validation
        role = serializer.validated_data.get('role')
        age = serializer.validated_data.get('age')

        if role == 'donor' and age is not None and age < 18:
            return Response(
                {"error": "Donor must be 18+"},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def get_donors(request):
    donors = Register.objects.filter(role='donor')  
    serializer = RegisterSerializer(donors, many=True)
    return Response(serializer.data)

@api_view(['PATCH'])
def update_user(request, id):
    try:
        user = Register.objects.get(id=id)
    except Register.DoesNotExist:
        return Response({"error": "User not found"}, status=404)

    serializer = RegisterSerializer(user, data=request.data, partial=True)

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Updated successfully"})
    
    return Response(serializer.errors, status=400)

@api_view(['GET'])
def get_available_donors(request):
    priority = request.GET.get('priority')
    blood = request.GET.get('blood')

    donors = Register.objects.filter(role='donor', blood_group=blood)

    today = date.today()

    if priority == "Immediate":
        donors = donors.filter(last_donate_date__lte=today - timedelta(days=90))
    elif priority == "Soon":
        donors = donors.filter(last_donate_date__lte=today - timedelta(days=60))

    serializer = RegisterSerializer(donors, many=True)
    return Response(serializer.data)

