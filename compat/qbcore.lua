--- Compat QBCore / QBox para Zyra Anims ---

local frameworkState = GetResourceState('qb-core')
local qbxState = GetResourceState('qbx_core')

if (frameworkState ~= 'started' and frameworkState ~= 'starting')
    and (qbxState ~= 'started' and qbxState ~= 'starting') then
    return
end

local api = exports[GetCurrentResourceName()]
local QBCore = nil

if qbxState == 'started' or qbxState == 'starting' then
    QBCore = exports['qb-core'] and exports['qb-core']:GetCoreObject() or nil
else
    QBCore = exports['qb-core']:GetCoreObject()
end

local PlayerData = QBCore and QBCore.Functions.GetPlayerData() or {}

local function isBlocked()
    local metadata = PlayerData and PlayerData.metadata
    if not metadata then return false end
    return metadata.inlaststand or metadata.isdead or metadata.ishandcuffed
end

RegisterNetEvent('QBCore:Client:OnPlayerLoaded', function()
    if QBCore then
        PlayerData = QBCore.Functions.GetPlayerData()
    end
end)

RegisterNetEvent('QBCore:Client:OnPlayerUnload', function()
    PlayerData = nil
end)

RegisterNetEvent('QBCore:Player:SetPlayerData', function(data)
    PlayerData = data
end)

RegisterNetEvent('animations:client:PlayEmote', function(data)
    if not isBlocked() then
        local emote = data[1]
        if emote then
            api:playEmoteByCommand(emote)
        end
    end
end)

RegisterNetEvent('animations:client:EmoteMenu', function()
    if not isBlocked() then
        api:toggleMenu()
    end
end)

RegisterNetEvent('animations:client:ListEmotes', function()
    if not isBlocked() then
        api:listEmotes('Emotes')
    end
end)

RegisterNetEvent('animations:client:Walk', function(data)
    if not isBlocked() then
        local walk = data[1]
        if walk then
            api:setWalk(walk)
        end
    end
end)

RegisterNetEvent('animations:client:ListWalks', function()
    if not isBlocked() then
        api:listEmotes('Walks')
    end
end)

RegisterNetEvent('animations:ToggleCanDoAnims', function(_bool)
    api:setLimitation(_bool)
end)

RegisterNetEvent('animations:client:EmoteCommandStart', function(data)
    if not isBlocked() and not api:isLimited() then
        local emote = data[1]
        if emote then
            api:playEmoteByCommand(emote)
        end
    end
end)
