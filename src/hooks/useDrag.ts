import { useRef, useCallback, useEffect, useState } from "react";

export const useDrag = (onDragEnd: (x: number, y: number) => void) => {
  const [isDragging, setIsDragging] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    startX: 0,
    startY: 0,
    initialX: 0,
    initialY: 0,
    currentX: 0,
    currentY: 0,
  });

  // Save onDragEnd in a ref to avoid stale closure
  const onDragEndRef = useRef(onDragEnd);
  useEffect(() => {
    onDragEndRef.current = onDragEnd;
  }, [onDragEnd]);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, currentX: number, currentY: number) => {
      e.stopPropagation();
      e.preventDefault();

      dragState.current = {
        startX: e.clientX,
        startY: e.clientY,
        initialX: currentX,
        initialY: currentY,
        currentX: 0,
        currentY: 0,
      };

      setIsDragging(true);
    },
    [],
  );

  // Effect to handle mousemove/mouseup while dragging
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - dragState.current.startX;
      const dy = e.clientY - dragState.current.startY;
      dragState.current.currentX = dx;
      dragState.current.currentY = dy;

      if (elementRef.current) {
        elementRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);

      if (elementRef.current) {
        elementRef.current.style.transform = "";
      }

      const finalX = dragState.current.initialX + dragState.current.currentX;
      const finalY = dragState.current.initialY + dragState.current.currentY;

      onDragEndRef.current(finalX, finalY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]); // only re-run when dragging state changes

  return { handleMouseDown, elementRef, isDragging };
};
