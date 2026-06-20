// Shared high-performance store to prevent React re-renders on every scroll/mouse event.
// This allows GSAP to animate these values, which are then read directly inside R3F's useFrame loop.
export const scrollStore = {
  progress: 0,      // Overall section progress (0 to 11)
  mouseX: 0,        // Mouse X position (-1 to 1)
  mouseY: 0,        // Mouse Y position (-1 to 1)
  
  // Watch Customizer active configurations
  configurator: {
    materialPreset: 'Titanium',
    strapStyle: 'metal' as 'metal' | 'sport' | 'leather',
    dialColor: 'black',
  },

  // Active watch index for Collection hover
  collectionHoveredIndex: -1, // -1 means none
};
