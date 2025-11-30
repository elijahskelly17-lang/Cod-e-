package com.example.pausemod;

import net.minecraft.client.Minecraft;
import net.minecraft.client.settings.KeyBinding;
import net.minecraftforge.api.distmarker.Dist;
import net.minecraftforge.client.event.InputEvent;
import net.minecraftforge.client.settings.KeyConflictContext;
import net.minecraftforge.client.settings.KeyModifier;
import net.minecraftforge.common.MinecraftForge;
import net.minecraftforge.event.TickEvent;
import net.minecraftforge.fml.client.registry.ClientRegistry;
import net.minecraftforge.fml.common.Mod;
import org.lwjgl.glfw.GLFW;

@Mod("pausemod")
public class PauseMod {

    private static KeyBinding pauseKey;
    private boolean isPaused = false;

    public PauseMod() {
        MinecraftForge.EVENT_BUS.register(this);

        pauseKey = new KeyBinding(
                "key.pausemod.toggle",       // Description
                KeyConflictContext.IN_GAME,  // Only works in game
                KeyModifier.NONE,            // No modifier
                GLFW.GLFW_KEY_R,             // Key (R)
                "key.categories.movement"    // Category
        );

        ClientRegistry.registerKeyBinding(pauseKey);
    }

    @SubscribeEvent
    public void onKeyInput(InputEvent.KeyInputEvent event) {
        Minecraft mc = Minecraft.getInstance();
        if (pauseKey.isPressed()) {
            isPaused = !isPaused;
            mc.player.sendMessage(
                net.minecraft.network.chat.Component.literal(isPaused ? "Paused!" : "Unpaused!"), mc.player.getUUID()
            );
        }
    }

    @SubscribeEvent
    public void onPlayerTick(TickEvent.PlayerTickEvent event) {
        if (isPaused && event.phase == TickEvent.Phase.START && !event.player.level.isClientSide) {
            // Freeze player movement
            event.player.setDeltaMovement(0, 0, 0);
            event.player.input.leftImpulse = 0;
            event.player.input.forwardImpulse = 0;
            event.player.input.jumping = false;
            event.player.input.shiftKeyDown = false;
        }
    }
}