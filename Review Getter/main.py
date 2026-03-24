import uiautomation as auto
import time

last = None
reviews = []
dict = {}
while True:
    x, y = auto.GetCursorPos()
    control = auto.ControlFromPoint(x, y)

    if control:
        name = control.Name
        if name != last:
            print(None if name[:11]=="Information" else name)
            last = name
    auto.SendKeys('{DOWN}')
    time.sleep(0.1)