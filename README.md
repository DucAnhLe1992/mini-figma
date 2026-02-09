# Mini Figma - Creative Editor Practice

A lightweight Figma-like editor built in 3 days to explore creative tooling domain, specifically designed as a portfolio project for Smartly.io Creative Editor position.

🔗 **[Live Demo](https://your-username.vercel.app)** `to be updated`

![Demo Screenshot](./screenshot.png) `to be updated`

## ✨ Features

- **Interactive Canvas**: Drag & drop elements with smooth 60fps performance
- **Smart Resize**: 8-direction resize handles with rotation support using matrix transformation
- **Undo/Redo**: Command Pattern implementation with 50-step history
- **Layer Management**: Visual layer panel with reordering and deletion
- **Properties Panel**: Real-time editing of position, size, rotation, colors
- **Export Options**:
  - **PNG**: High-res export (1080x1080) for social media ads
  - **JSON**: Smartly-compatible template format with variable binding (`{{}}`)

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript (Strict Mode)
- **State Management**: Zustand + Immer (immutable state)
- **Styling**: Tailwind CSS
- **Performance**: RAF for smooth dragging, throttled state updates

## 🏗 Architecture
```
┌─────────────────────────────────────────────────────────┐
│                     USER INTERFACE                      │
├──────────┬──────────────────────────────┬───────────────┤
│ Layers   │         Canvas               │  Properties   │
│ Panel    │    (Interactive Area)        │   Panel       │
│          │                              │               │
│  - List  │    - Drag & Drop             │  - Position   │
│  - Select│    - Resize Handles          │  - Rotation   │
│  - Delete│    - Rotation Math           │  - Colors     │
└────┬─────┴──────────────┬───────────────┴───────┬───────┘
│                    │                       │
└────────────────────┼───────────────────────┘
▼
┌─────────────────────┐
│   Zustand Store     │
│   (State + History) │
└──────────┬──────────┘
▼
┌─────────────────────┐
│   Export Engines    │
│   - PNG Renderer    │
│   - JSON Template   │
└─────────────────────┘
```

## 🎯 Key Implementation Details

### Rotation + Resize Math
When an element is rotated, dragging "right" on screen doesn't simply increase width. I implemented inverse rotation matrix to transform mouse deltas from screen space to element's local coordinate system:

```typescript
const transformDeltaToLocal = (dx, dy, rotation) => {
  const rad = toRadians(-rotation);
  return {
    x: dx * cos(rad) - dy * sin(rad),
    y: dx * sin(rad) + dy * cos(rad)
  };
};
```

### Performance Optimization
- Visual Updates: Use requestAnimationFrame for smooth dragging (bypass React render cycle)
- State Updates: Throttled to 16ms to prevent excessive re-renders
- Memory: Command pattern with 50-step history limit to prevent memory leaks

## 🚀 Getting Started

```bash
# Clone and install
git clone https://github.com/DucAnhLe1992/mini-figma.git
cd mini-figma
npm install

# Run dev
npm run dev

# Build for production
npm run build
```

## 📝 Context
#### Built as a technical exploration for Smartly.io's Creative Editor role. This project demonstrates:
- Understanding of creative tooling domain (Figma/Canva-like interactions)
- TypeScript strict typing with discriminated unions
- State management for complex UI applications
- Performance optimization for canvas interactions

## 🔮 Future Improvements
- [ ] Multi-select with Shift key
- [ ] Group/Ungroup elements
- [ ] Image upload support
- [ ] Text wrapping and multi-line support
- [ ] Collaborative editing (WebSockets)

Built with ❤️ by **[Duc Anh Le](https://github.com/DucAnhLe1992)**