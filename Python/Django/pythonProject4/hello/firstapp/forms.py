from django import forms

class UserForm(forms.Form):
    req_text = forms.RegexField(label='Текст', regex=r'^[0-9][A-F][0-9]$')
    #ip_address = forms.GenericIPAddressField(label='IP Address', help_text='Пример формата 192.0.2.0')
    #email = forms.EmailField(label="Электронный адрес", help_text='Обязательный символ - @')
    #name = forms.CharField(label='Имя клиента', required=False)
    #vyb = forms.NullBooleanField(label = 'Вы поедете в Сочи этим летом?')
    #basket = forms.BooleanField(label='Положить товар в корзину', required=False)
 #   name = forms.CharField(label='Имя клиента')
  #  age = forms.IntegerField(label='Возвраст клиента')
