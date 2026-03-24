import pyautogui as clicker
import uiautomation as auto
import time

time.sleep(5)

x, y = auto.GetCursorPos()
print(x,y)

clicker.hotkey("alt","tab")
time.sleep(1)
clicker.scroll(-1)
time.sleep(1)
print(auto.GetFocusedControl().Name)        

# x, y = auto.GetCursorPos()
# print(f"X: {x}, Y: {y}")