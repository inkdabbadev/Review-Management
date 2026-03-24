# import uiautomation as auto
# import time

# last_name = None

# while True:
#     window = auto.GetFocusedControl()
#     if window and window.Name != last_name:
#         print(window)
#         print("=" * 150)
#         print(window.Name)
#         print("=" * 150)
#         last_name = window.Name

#     time.sleep(0.1)


import uiautomation as auto
import time
import pyautogui as key
last = None
key.moveTo(45,495)
key.hotkey("alt","tab")

while True:
    key.scroll(-5)
    x, y = auto.GetCursorPos()
    control = auto.ControlFromPoint(x, y)

    if control:
        name = control.Name
        if name != last:
            print(name)
            
            last = name

    time.sleep(0.1)