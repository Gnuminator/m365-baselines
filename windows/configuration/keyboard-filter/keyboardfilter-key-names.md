---
source: https://learn.microsoft.com/windows/configuration/keyboard-filter/keyboardfilter-key-names
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2sX8LM49yM/C7LS23HyfvZ7ZlWk="
last_modified: Sat, 05 Dec 2026 05:08:33 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/keyboard-filter/keyboardfilter-key-names
sha256: 27afb3d10145ba63102080c5a6ae59f8c4dd4f2bd0eed1d4858e52a308f75ccd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Keyboard Filter key names

**Supported Editions** ✅ IoT Enterprise LTSC✅ IoT Enterprise ✅ Enterprise LTSC✅ Enterprise ✅ Education

You can configure Keyboard Filter to block keys or key combinations. A key combination consists of one or more modifier keys, separated by a plus sign (+), and either a key name or a key scan code. In addition to the keys listed in the following tables, you can use the predefined key combinations names as custom key combinations. However, we recommend using the predefined key settings when enabling or disabling predefined key combinations.

The key names are grouped as follows:

- Modifier keys
- System keys
- Cursor and edit keys
- State keys
- OEM keys
- Function keys
- Numeric keypad keys

## Modifier keys

You can use the modifier keys listed in the following table when you configure keyboard filter. Multiple modifiers are separated by a plus sign (+). You can also configure Keyboard Filter to block any modifier key even if it's not part of a key combination.

| Modifier key name | Virtual key | Description |
| --- | --- | --- |
| `Ctrl` | VK\_CONTROL | The Ctrl key |
| `LCtrl` | VK\_LCONTROL | The left Ctrl key |
| `RCtrl` | VK\_RCONTROL | The right Ctrl key |
| `Control` | VK\_CONTROL | The Ctrl key |
| `LControl` | VK\_LCONTROL | The left Ctrl key |
| `RControl` | VK\_RCONTROL | The right Ctrl key |
| `Alt` | VK\_MENU | The Alt key |
| `LAlt` | VK\_LMENU | The left Alt key |
| `RAlt` | VK\_RMENU | The right Alt key |
| `Shift` | VK\_SHIFT | The Shift key |
| `LShift` | VK\_LSHIFT | The left Shift key |
| `RShift` | VK\_RSHIFT | The right Shift key |
| `Win` | VK\_WIN | The Windows logo key |
| `LWin` | VK\_LWIN | The left Windows logo key |
| `RWin` | VK\_RWIN | The right Windows logo key |
| `Windows` | VK\_WIN | The Windows logo key |
| `LWindows` | VK\_LWIN | The left Windows logo key |
| `RWindows` | VK\_RWIN | The right Windows key |

## System keys

| Modifier key name | Virtual key | Description |
| --- | --- | --- |
| `Ctrl` | VK\_CONTROL | The Ctrl key |
| `LCtrl` | VK\_LCONTROL | The left Ctrl key |
| `RCtrl` | VK\_RCONTROL | The right Ctrl key |
| `Control` | VK\_CONTROL | The Ctrl key |
| `LControl` | VK\_LCONTROL | The left Ctrl key |
| `RControl` | VK\_RCONTROL | The right Ctrl key |
| `Alt` | VK\_MENU | The Alt key |
| `LAlt` | VK\_LMENU | The left Alt key |
| `RAlt` | VK\_RMENU | The right Alt key |
| `Shift` | VK\_SHIFT | The Shift key |
| `LShift` | VK\_LSHIFT | The left Shift key |
| `RShift` | VK\_RSHIFT | The right Shift key |
| `Win` | VK\_WIN | The Windows logo key |
| `LWin` | VK\_LWIN | The left Windows logo key |
| `RWin` | VK\_RWIN | The right Windows logo key |
| `Windows` | VK\_WIN | The Windows logo key |
| `LWindows` | VK\_LWIN | The left Windows logo key |
| `RWindows` | VK\_RWIN | The right Windows logo key |

## Cursor and edit keys

| Key name | Virtual key | Description |
| --- | --- | --- |
| `PageUp` | VK\_PRIOR | The Page Up key |
| `Prior` | VK\_PRIOR | The Page Up key |
| `PgUp` | VK\_PRIOR | The Page Up key |
| `PageDown` | VK\_NEXT | The Page Down key |
| `PgDown` | VK\_NEXT | The Page Down key |
| `Next` | VK\_NEXT | The Page Down key |
| `End` | VK\_END | The End key |
| `Home` | VK\_HOME | The Home key |
| `Left` | VK\_LEFT | The Left Arrow key |
| `Up` | VK\_UP | The Up Arrow key |
| `Right` | VK\_RIGHT | The Right Arrow key |
| `Down` | VK\_DOWN | The Down Arrow key |
| `Insert` | VK\_INSERT | The Insert key |
| `Delete` | VK\_DELETE | The Delete key |
| `Del` | VK\_DELETE | The Delete key |
| `Separator` | VK\_SEPARATOR | The Separator key |

## State keys

| Key name | Virtual key | Description |
| --- | --- | --- |
| `NumLock` | VK\_NUMLOCK | The Num Lock key |
| `ScrollLock` | VK\_SCROLL | The Scroll Lock key |
| `Scroll` | VK\_SCROLL | The Scroll Lock key |
| `CapsLock` | VK\_CAPITAL | The Caps Lock key |
| `Capital` | VK\_CAPITAL | The Caps Lock key |

## OEM keys

| Key name | Virtual key | Description |
| --- | --- | --- |
| `KeypadEqual` | VK\_OEM\_NEC\_EQUAL | The Equals (=) key on the numeric keypad (OEM-specific) |
| `Dictionary` | VK\_OEM\_FJ\_JISHO | The Dictionary key (OEM-specific) |
| `Unregister` | VK\_OEM\_FJ\_MASSHOU | The Unregister Word key (OEM-specific) |
| `Register` | VK\_OEM\_FJ\_TOUROKU | The Register Word key (OEM-specific) |
| `LeftOyayubi` | VK\_OEM\_FJ\_LOYA | The Left OYAYUBI key (OEM-specific) |
| `RightOyayubi` | VK\_OEM\_FJ\_ROYA | The Right OYAYUBI key (OEM-specific) |
| `OemPlus` | VK\_OEM\_PLUS | For any country/region, the Plus Sign (+) key |
| `OemComma` | VK\_OEM\_COMMA | For any country/region, the Comma (,) key |
| `OemMinus` | VK\_OEM\_MINUS | For any country/region, the Minus Sign (-) key |
| `OemPeriod` | VK\_OEM\_PERIOD | For any country/region, the Period (.) key |
| `Oem1` | VK\_OEM\_1 | Varies by keyboard |
| `Oem2` | VK\_OEM\_2 | Varies by keyboard |
| `Oem3` | VK\_OEM\_3 | Varies by keyboard |
| `Oem4` | VK\_OEM\_4 | Varies by keyboard |
| `Oem5` | VK\_OEM\_5 | Varies by keyboard |
| `Oem6` | VK\_OEM\_6 | Varies by keyboard |
| `Oem7` | VK\_OEM\_7 | Varies by keyboard |
| `Oem8` | VK\_OEM\_8 | Varies by keyboard |
| `OemAX` | VK\_OEM\_AX | The AX key on a Japanese AX keyboard |
| `Oem102` | VK\_OEM\_102 | Either the angle bracket key or the backslash key on the RT 102-key keyboard |

## Function keys

| Key name | Virtual key | Description |
| --- | --- | --- |
| `F1` | VK\_F1 | The F1 key |
| `F2` | VK\_F2 | The F2 key |
| `F3` | VK\_F3 | The F3 key |
| `F4` | VK\_F4 | The F4 key |
| `F5` | VK\_F5 | The F5 key |
| `F6` | VK\_F6 | The F6 key |
| `F7` | VK\_F7 | The F7 key |
| `F8` | VK\_F8 | The F8 key |
| `F9` | VK\_F9 | The F9 key |
| `F10` | VK\_F10 | The F10 key |
| `F11` | VK\_F11 | The F11 key |
| `F12` | VK\_F12 | The F12 key |
| `F13` | VK\_F13 | The F13 key |
| `F14` | VK\_F14 | The F14 key |
| `F15` | VK\_F15 | The F15 key |
| `F16` | VK\_F16 | The F16 key |
| `F17` | VK\_F17 | The F17 key |
| `F18` | VK\_F18 | The F18 key |
| `F19` | VK\_F19 | The F19 key |
| `F20` | VK\_F20 | The F20 key |
| `F21` | VK\_F21 | The F21 key |
| `F22` | VK\_F22 | The F22 key |
| `F23` | VK\_F23 | The F23 key |
| `F24` | VK\_F24 | The F24 key |

## Numeric keypad keys

| Key name | Virtual key | Description |
| --- | --- | --- |
| `Numpad0` | VK\_NUMPAD0 | The 0 key on the numeric keypad |
| `Numpad1` | VK\_NUMPAD1 | The 1 key on the numeric keypad |
| `Numpad2` | VK\_NUMPAD2 | The 2 key on the numeric keypad |
| `Numpad3` | VK\_NUMPAD3 | The 3 key on the numeric keypad |
| `Numpad4` | VK\_NUMPAD4 | The 4 key on the numeric keypad |
| `Numpad5` | VK\_NUMPAD5 | The 5 key on the numeric keypad |
| `Numpad6` | VK\_NUMPAD6 | The 6 key on the numeric keypad |
| `Numpad7` | VK\_NUMPAD7 | The 7 key on the numeric keypad |
| `Numpad8` | VK\_NUMPAD8 | The 8 key on the numeric keypad |
| `Numpad9` | VK\_NUMPAD9 | The 9 key on the numeric keypad |
| `Multiply` | VK\_MULTIPLY | The Multiply (\*) key on the numeric keypad |
| `Add` | VK\_ADD | The Add (+) key on the numeric keypad |
| `Subtract` | VK\_SUBTRACT | The Subtract (-) key on the numeric keypad |
| `Decimal` | VK\_DECIMAL | The Decimal (.) key on the numeric keypad |
| `Divide` | VK\_DIVIDE | The Divide (/) key on the numeric keypad |
