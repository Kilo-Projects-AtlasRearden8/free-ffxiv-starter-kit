# Macro List for New FFXIV Players

Macros are custom commands you write yourself to automate chat messages, target changes, and skill sequences. They are optional, but a few beginner macros make healing and party life much easier. This list explains how to make macros, which ones are worth using, and which ones to avoid. Written by Asdale Dynamics, LLC for brand-new players.

## What a Macro Does

A macro is a short script stored in your Macro Palette. You can drag it to your hotbar like any skill. When you press it, the game runs the commands in order.

Macros can:

- Send messages to party chat (`/p`)
- Change your target (`/target`, `/focus`)
- Use abilities (`/ac`)
- Place raid markers (`/marker`)
- Play emotes (`/e`)

Macros cannot:

- Play the game for you (no automatic rotation loops)
- Wait for cooldowns intelligently
- Read enemy HP or buffs
- Cast spells based on conditions like "if tank is below 50%"

## How to Create a Macro

1. Open the main menu and choose **Macros**.
2. Choose an empty macro slot and name it.
3. Type your macro commands, one per line.
4. Choose an icon, or check **"Auto translate"** if you want the icon to update based on the first ability in the macro.
5. Save it, then drag the macro from the Macro Palette onto your hotbar.

Use `/mmerror off` at the start of a macro to hide error messages when an ability is not ready. This keeps your chat clean.

## Beginner Macros

### 1. Target the Tank

Healers spend most of their time healing the tank. This macro sets your target to the tank in your party:

```
/target <pt1>
```

Party member 1 is usually the tank in Duty Finder groups. Drag this to your hotbar and press it whenever you need to switch back to the tank quickly.

### 2. Target Yourself

```
/target <me>
```

Useful if you need to cast a self-heal or check your own status effects quickly.

### 3. Focus Target

```
/focus <pt1>
```

Sets the tank as your focus target. You can then use focus-target macros to keep an eye on the tank without losing your main target.

### 4. Heal the Tank

A simple macro that targets the tank and casts Cure II:

```
/mmerror off
/target <pt1>
/ac "Cure II" <t>
```

Pressing this once switches to the tank and begins casting Cure II. Because it uses `/ac`, it respects the global cooldown like a normal spell.

### 5. Raise Announcement

When you revive a fallen ally, tell the party so nobody else wastes a raise:

```
/mmerror off
/p Raising <t>!
/ac "Raise" <t>
```

### 6. Limit Break Announcement

Limit Breaks are powerful party-wide abilities. As a healer, your Limit Breaks heal and shield the whole party. Announce it so the party knows:

```
/p Limit Break incoming!
/ac "White Wind" <t>
```

(Replace `White Wind` with your actual healer Limit Break name at your level.)

### 7. Raid Marker: Attack 1

Tanks use markers to show kill order. You can place one as a helper:

```
/marker add 1 <t>
```

This places the "1" marker on your current target. Use it only if the tank asks you to; otherwise let the tank mark.

### 8. Emote Macro

```
/e Ready to heal!
```

Good for roleplay or letting friends know you are ready before a duty starts.

## Macro Palette Tips

- You can have multiple macro palettes. Switch between them with the palette tabs.
- Macros show on your hotbar with a small "M" icon.
- Right-click a macro on your hotbar to edit it quickly.
- The macro icon can be set to match the first `/ac` ability so it shows cooldowns correctly.

## Macros to Avoid as a Beginner

- **Combo macros:** Do not chain multiple healing spells into one macro with no waits. FFXIV macros do not pause for cooldowns or cast times, so a multi-skill macro often fires only the first spell and wastes the rest.
- **"Do everything" healing macros:** Healing requires judgment about who needs help. A macro cannot see HP bars intelligently. Learn to heal manually first.
- **Mouseover target macros:** These require add-on support or complex setup and are not necessary in early content.

## Test Your Macros

Before a duty, try each macro in an open field or town:

1. Target a party member or NPC.
2. Press the macro.
3. Confirm it did what you expected (target changed, spell cast, message sent).

If a macro errors out, check the spelling of ability names. FFXIV ability names are case-sensitive and must match exactly, including spaces and quotation marks.

This kit is produced by Asdale Dynamics, LLC, and is fan-made, printable, and free of game assets. It contains no official Square Enix material.
