from tkinter import tk, simpledialog, messagebox

root = tk()
tk.title('Опросник')
tk.geometry('500x500')

query = simpledialog.askstring('Ваш вопрос', 'Что такое tkinter?')

# Показываем сообщение
messagebox.showinfo('Ответ', 'Вы ввели: ' + query)

# Вопрос да или нет
answer = messagebox.askyesno('Закончить', 'Вы уверены?')

if answer:
   print('До свидания.')