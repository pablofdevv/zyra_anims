-- Zyra Anims | Bailes sincronizados generados desde dance_emotes
local dances = require('data.animations.dance_emotes')
local options = {}

local function deepCopy(tbl)
    if type(tbl) ~= 'table' then return tbl end
    local copy = {}
    for k, v in pairs(tbl) do
        copy[k] = deepCopy(v)
    end
    return copy
end

for i = 1, #dances do
    local emote = deepCopy(dances[i])
    emote.Command = 's' .. tostring(emote.Command)
    if not emote.Options then emote.Options = {} end
    emote.Options.Shared = { OtherEmote = emote.Command }
    emote.Synchronized = true
    options[#options + 1] = emote
end

return options