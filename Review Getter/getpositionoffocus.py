import uiautomation as auto
import pyautogui as key

import time

time.sleep(0.1)  # let focus update
key.hotkey("alt","tab")
key.press("tab")
time.sleep(1)
key.press("tab")
time.sleep(1)
key.press("tab")
time.sleep(1)


ctrl = auto.GetFocusedControl()

if ctrl:
    rect = ctrl.BoundingRectangle
    print("Focused control position:")
    print(f"Left={rect.left}, Top={rect.top}, Right={rect.right}, Bottom={rect.bottom}")

    # Center point
    cx = (rect.left + rect.right) // 2
    cy = (rect.top + rect.bottom) // 2
    print("Center:", cx, cy)
    auto.SetCursorPos(cx, cy)
    print(rect)
    print(ctrl)