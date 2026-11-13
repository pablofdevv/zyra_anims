-- Zyra Anims | Server
-- Props se spawnean en cliente (mas estable). El server solo gestiona sync/ptfx.

RegisterNetEvent('emotemenu:deleteProps', function()
    -- Compat: el cliente limpia sus props locales.
end)

RegisterNetEvent('emotemenu:requestSynchronizedEmote', function(target, senderData, targetData)
    local src = source
    if type(senderData) ~= 'table' or not senderData.Synchronized then return end
    if type(target) ~= 'number' then return end

    local senderPed, targetPed = GetPlayerPed(src), GetPlayerPed(target)
    if senderPed == 0 or targetPed == 0 then return end

    local distance = #(GetEntityCoords(senderPed) - GetEntityCoords(targetPed))
    if distance > 5.0 then return end

    if senderData.SkipRequest then
        TriggerClientEvent('emotemenu:targetStartSynchronizedEmote', target, src, senderData, targetData)
        TriggerClientEvent('emotemenu:senderStartSynchronizedEmote', src, target, senderData)
        return
    end

    TriggerClientEvent('emotemenu:synchronizedEmoteRequest', target, src, senderData, targetData)
end)

RegisterNetEvent('emotemenu:synchronizedEmoteResponse', function(sender, senderData, targetData)
    local src = source
    if type(senderData) ~= 'table' or not senderData.Synchronized then return end
    if type(sender) ~= 'number' then return end

    local senderPed, targetPed = GetPlayerPed(sender), GetPlayerPed(src)
    if senderPed == 0 or targetPed == 0 then return end

    local distance = #(GetEntityCoords(senderPed) - GetEntityCoords(targetPed))
    if distance > 5.0 then return end

    TriggerClientEvent('emotemenu:targetStartSynchronizedEmote', src, sender, senderData, targetData)
    TriggerClientEvent('emotemenu:senderStartSynchronizedEmote', sender, src, senderData)
end)

RegisterNetEvent('emotemenu:synchronizedEmoteRejected', function(sender)
    if type(sender) ~= 'number' then return end
    TriggerClientEvent('emotemenu:synchronizedEmoteRejected', sender)
end)

RegisterNetEvent('emotemenu:cancelSynchronizedEmote', function(otherPlayer)
    if type(otherPlayer) == 'number' then
        TriggerClientEvent('emotemenu:cancelSynchronizedEmote', otherPlayer)
    end
end)

RegisterNetEvent('emotemenu:syncPtfx', function(asset, name, placement, bone, color)
    local src = source
    local player = Player(src)
    if not player then return end

    player.state:set('ptfxAsset', asset, true)
    player.state:set('ptfxName', name, true)
    player.state:set('ptfxOffset', placement and placement[1] or nil, true)
    player.state:set('ptfxRot', placement and placement[2] or nil, true)
    player.state:set('ptfxScale', placement and placement[3] or 1.0, true)
    player.state:set('ptfxBone', bone, true)
    player.state:set('ptfxColor', color, true)
end)

print('^2[zyra_anims]^7 Server listo (props client-side)')
