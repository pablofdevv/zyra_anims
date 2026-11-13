Config = {
    -- Zyra Anims (recurso 100% autonomo: datos + stream propios, no requiere scully_emotemenu)
    Language = 'es',
    Brand = 'Zyra',
    ResourceLabel = 'Zyra Anims',

    -- You can disable the emote position selector on emotes with the Placement flag here.
    EnableEmotePlacement = true,
    -- You can disable the emote binds option here.
    EnableEmoteBinds = true,
    -- Block players from using weapons while doing an emote.
    EnableWeaponBlock = false,
    -- Block players from aiming and shooting while doing an emote.
    EnableAimShootBlock = true,
    -- Set this to '' to disable the key.
    CancelEmoteKey = 'x',
    -- Set this to '' to disable the key.
    HandsUpKey = 'x',
    -- Set this to '' to disable the key.
    CrossArmsKey = 'g',
    -- Set this to '' to disable the key.
    StanceKey = 'LCONTROL',
    -- Set this to '' to disable the key.
    PointKey = 'b',
    -- Set this if you really wanna disable emotes in vehicles, if enabled they only play the upper body part of the emote.
    AllowedInVehicles = true,
    -- Cooldown in milliseconds between doing emotes.
    EmoteCooldown = 500,
    -- Commands to play an emote.
    EmotePlayCommands = {'e', 'emote', 'a'},
    -- Commands to set a walk style.
    WalkSetCommands = {'w', 'walk'},
    -- Commands to open the menu.
    MenuOpenCommands = {'em', 'emotemenu', 'anims'},
    -- Set this to '' to disable the key.
    MenuKeybind = 'F3',
    -- You can change the menu position here.
    MenuPosition = 'top-right',
    -- You can change the notification position here
    NotificationPosition = 'top',
    -- You can change the help alert position here
    HelpAlertPosition = 'right-center',
    -- Set this to '' to disable the key.
    RagdollKeybind = 'z',
    -- Set this to '' to disable the key.
    PtfxKeybind = 'g',
    -- You can enable automated ptfx on emotes with the Auto flag here.
    EnableAutoPtfx = false,
    -- You can enable the NSFW emotes here. Can be true, false or 'limited'
    EnableNSFWEmotes = 'limited',
    -- You can enable the gang emotes here.
    EnableGangEmotes = true,
    -- You can enable the social movement emotes here.
    EnableSocialMovementEmotes = true,
    -- You can enable the consumable emotes here.
    EnableConsumableEmotes = true,
    -- You can enable the synchronized emotes here.
    EnableSynchronizedEmotes = true,
    -- You can enable the animal emotes here.
    EnableAnimalEmotes = true,
    -- You can enable radial menu usage here.
    EnableRadialMenu = false,

    disableControls = {1, 142, 2, 24, 257, 25, 106, 287, 286, 18, 45, 80, 140, 263, 22, 26, 199, 24, 25, 36}
}
