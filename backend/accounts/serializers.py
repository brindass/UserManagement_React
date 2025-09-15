from rest_framework import serializers
from .models import MyUser
from django.contrib.auth import authenticate

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = MyUser
        fields = ('id','email','password','first_name','last_name')

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = MyUser.objects.create(**validated_data)
        user.set_password(password)
        user.save()
        return user
    
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = MyUser
        fields = ('id','email','first_name','last_name','is_active','is_admin','profile_image','date_joined')

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
 
    def validate(self, data):
        user = authenticate(username=data.get('email'),
        password=data.get('password'))
        if not user:
            raise serializers.ValidationError('Invalid credentials')
        data['user'] = user
        return data