import React, { useState, useRef, useCallback, useEffect } from "react";
import Spline from "@splinetool/react-spline";
import Popup from "./Popup";
import { buildingData } from "./ResumeData";

export default function SplineScene() {
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const splineRef = useRef(null);
  const containerRef = useRef(null);

  const handleClick = useCallback((e) => {
    console.log("=== Click Event Debug ===");
    console.log("Full event object:", e);
    console.log("Event target:", e.target);
    console.log("Event type:", e.type);
    
    
    const possibleNames = [];

    
    if (e.target?.name) {
      possibleNames.push(e.target.name);
    }
    
    
    if (e.target?.object?.name) {
      possibleNames.push(e.target.object.name);
    }
    
    
    if (e.detail?.target?.name) {
      possibleNames.push(e.detail.target.name);
    }
    
    
    if (e.target?.parent?.name) {
      possibleNames.push(e.target.parent.name);
    }
    
    
    if (e.target) {
      let current = e.target;
      for (let i = 0; i < 10 && current; i++) {
        if (current.name && !possibleNames.includes(current.name)) {
          possibleNames.push(current.name);
        }
        if (current.parent && current.parent.name && !possibleNames.includes(current.parent.name)) {
          possibleNames.push(current.parent.name);
        }
        if (current.object && current.object.name && !possibleNames.includes(current.object.name)) {
          possibleNames.push(current.object.name);
        }
        current = current.parent || current.object;
        if (!current) break;
      }
    }
    
    console.log("All possible object names found:", possibleNames);
    console.log("Available building data keys:", Object.keys(buildingData));
    
    
    if (e.target) {
      console.log("Target properties:", Object.keys(e.target));
      console.log("Target name:", e.target.name);
      console.log("Target type:", e.target.type);
      if (e.target.parent) {
        console.log("Parent name:", e.target.parent.name);
      }
      if (e.target.object) {
        console.log("Object name:", e.target.object.name);
      }
    }
    
    for (const objName of possibleNames) {
      if (!objName) continue;
      
    
      if (buildingData[objName]) {
        console.log("✅ Exact match found! Opening popup for:", objName);
        setSelectedBuilding(buildingData[objName]);
        return;
      }
      
  
      const lowerName = objName.toLowerCase().trim();
      const matchingKey = Object.keys(buildingData).find(
        key => key.toLowerCase().trim() === lowerName
      );
      
      if (matchingKey) {
        console.log("✅ Case-insensitive match found! Opening popup for:", matchingKey);
        setSelectedBuilding(buildingData[matchingKey]);
        return;
      }
      
    
      const partialMatch = Object.keys(buildingData).find(
        key => {
          const keyLower = key.toLowerCase().trim();
          const nameLower = lowerName;
          return keyLower.includes(nameLower) || nameLower.includes(keyLower);
        }
      );
      
      if (partialMatch) {
        console.log("✅ Partial match found! Opening popup for:", partialMatch);
        setSelectedBuilding(buildingData[partialMatch]);
        return;
      }
      
      
      const buildingMatch = Object.keys(buildingData).find(key => {
        const keyLower = key.toLowerCase().trim();
        const nameLower = lowerName;
        
        
        const building1Pattern = /building\s*1|building1/i;
        const building2Pattern = /building\s*2|building2/i;
        
        if (keyLower === "building1" && building1Pattern.test(nameLower)) {
          return true;
        }
        if (keyLower === "building2" && building2Pattern.test(nameLower)) {
          return true;
        }
        if (nameLower === "building1" && building1Pattern.test(keyLower)) {
          return true;
        }
        if (nameLower === "building2" && building2Pattern.test(keyLower)) {
          return true;
        }
        
        
        const keyBuildingNum = keyLower.match(/building\s*(\d+)/);
        const nameBuildingNum = nameLower.match(/building\s*(\d+)/);
        
        if (keyBuildingNum && nameBuildingNum && keyBuildingNum[1] === nameBuildingNum[1]) {
          return true;
        }
        
        return false;
      });
      
      if (buildingMatch) {
        console.log("✅ Pattern match found! Opening popup for:", buildingMatch);
        setSelectedBuilding(buildingData[buildingMatch]);
        return;
      }
    }
    
    console.log("❌ No matching building data found for any of:", possibleNames);
  }, []);

  function onLoad(splineApp) {
    console.log("Spline scene loaded ✅");
    splineRef.current = splineApp;

    setTimeout(() => {
      try {
        
        const controls = splineApp.controls;
        
        if (controls) {
          
          if (typeof controls.rotateSpeed !== 'undefined') {
            controls.rotateSpeed = 0.25;
          }
          
          
          if (typeof controls.panSpeed !== 'undefined') {
            controls.panSpeed = 0.4;
          }
          
          if (typeof controls.zoomSpeed !== 'undefined') {
            controls.zoomSpeed = 0.3;
          }
          
          if (typeof controls.enableDamping !== 'undefined') {
            controls.enableDamping = true;
            controls.dampingFactor = 0.15; 
          }
          
          if (typeof controls.autoRotate !== 'undefined') {
            controls.autoRotate = false;
          }
          
          
          if (typeof controls.minDistance !== 'undefined') {
            controls.minDistance = 10; 
          }
          if (typeof controls.maxDistance !== 'undefined') {
            controls.maxDistance = 200; 
          }
          
          if (typeof controls.touches !== 'undefined') {
            controls.touches = {
              ONE: 2, 
              TWO: 1  
            };
          }
          
          console.log("✓ Camera controls configured with reduced sensitivity");
        }
        
        
        if (splineApp.renderer && splineApp.renderer.domElement) {
          const canvas = splineApp.renderer.domElement;
          
          const originalWheelHandler = canvas.onwheel;
          canvas.addEventListener('wheel', (e) => {
          
            const reducedDelta = e.deltaY * 0.3;
            const newEvent = new WheelEvent('wheel', {
              deltaY: reducedDelta,
              deltaX: e.deltaX * 0.3,
              deltaZ: e.deltaZ,
              deltaMode: e.deltaMode,
              clientX: e.clientX,
              clientY: e.clientY,
              bubbles: true,
              cancelable: true
            });
            
            Object.defineProperty(e, 'deltaY', {
              writable: true,
              value: reducedDelta
            });
            Object.defineProperty(e, 'deltaX', {
              writable: true,
              value: e.deltaX * 0.3
            });
          }, { passive: false });
        }
      } catch (error) {
        console.log("Could not configure camera controls:", error);
      }
    }, 100);

    try {
      splineApp.removeEventListener("mouseDown", handleClick);
      splineApp.removeEventListener("click", handleClick);
    } catch (e) {
  
    }

    console.log("Registering event listeners...");
    
    splineApp.addEventListener("mouseDown", handleClick);
    console.log("✓ Registered mouseDown listener");
    
    splineApp.addEventListener("click", handleClick);
    console.log("✓ Registered click listener");
    
    try {
      splineApp.addEventListener("pointerDown", handleClick);
      console.log("✓ Registered pointerDown listener");
    } catch (err) {
      console.log("pointerDown event not available");
    }

    const isBuilding = (objName) => {
      if (!objName) return false;
      
      const lowerName = objName.toLowerCase().trim();
      
      if (Object.keys(buildingData).some(key => key.toLowerCase().trim() === lowerName)) {
        return true;
      }
      
      if (Object.keys(buildingData).some(key => {
        const keyLower = key.toLowerCase().trim();
        return keyLower.includes(lowerName) || lowerName.includes(keyLower);
      })) {
        return true;
      }
      
      const buildingNum = lowerName.match(/building\s*(\d+)/);
      if (buildingNum) {
        const num = buildingNum[1];
        return Object.keys(buildingData).some(key => {
          const keyLower = key.toLowerCase().trim();
          return keyLower === `building${num}` || keyLower === `building ${num}`;
        });
      }
      
      return false;
    };

    splineApp.addEventListener("mouseHover", (e) => {
      const objName = e.target?.name || e.target?.object?.name || e.target?.parent?.name;
      if (isBuilding(objName)) {
        document.body.style.cursor = "pointer";
      }
    });

    splineApp.addEventListener("mouseHoverOut", () => {
      document.body.style.cursor = "default";
    });
    
    console.log("All event listeners registered successfully");
  }

  useEffect(() => {
    if (!splineRef.current) return;

    const configureControls = () => {
      try {
        const app = splineRef.current;
        if (!app || !app.controls) return;

        const controls = app.controls;
        
        if (controls.rotateSpeed !== undefined) {
          controls.rotateSpeed = 0.25; 
        }
        if (controls.panSpeed !== undefined) {
          controls.panSpeed = 0.4; 
        }
        if (controls.zoomSpeed !== undefined) {
          controls.zoomSpeed = 0.3; 
        }
        
        if (controls.enableDamping !== undefined) {
          controls.enableDamping = true;
          controls.dampingFactor = 0.15;
        }
        
        if (controls.minDistance !== undefined) {
          controls.minDistance = 10;
        }
        if (controls.maxDistance !== undefined) {
          controls.maxDistance = 200;
        }
        
        console.log("✓ Controls sensitivity reduced");
      } catch (error) {
        console.log("Error configuring controls:", error);
      }
    };

    const interval = setInterval(() => {
      if (splineRef.current && splineRef.current.controls) {
        configureControls();
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [splineRef.current]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e) => {
      const canvas = container.querySelector('canvas');
      if (!canvas) return;

      const reducedDeltaY = e.deltaY * 0.3; 
      const reducedDeltaX = e.deltaX * 0.3;
      
      const newEvent = new WheelEvent('wheel', {
        deltaY: reducedDeltaY,
        deltaX: reducedDeltaX,
        deltaZ: e.deltaZ,
        deltaMode: e.deltaMode,
        clientX: e.clientX,
        clientY: e.clientY,
        screenX: e.screenX,
        screenY: e.screenY,
        bubbles: true,
        cancelable: true,
        view: e.view
      });

      canvas.dispatchEvent(newEvent);
      e.preventDefault();
      e.stopPropagation();
    };

    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{ 
        width: "100%", 
        height: "100vh", 
        position: "relative",
        overflow: "hidden",
        touchAction: "none" 
      }}
    >
      <Spline
        scene="https://prod.spline.design/wgk7ywwqgGDcljle/scene.splinecode"
        onLoad={onLoad}
      />

      {selectedBuilding && (
        <Popup
          data={selectedBuilding}
          onClose={() => {
            console.log("Closing popup");
            setSelectedBuilding(null);
          }}
        />
      )}
    </div>
  );
}
