import React, { forwardRef } from "react";
import HeroContent from "./HeroContent";
import ScrollIndicator from "./ScrollIndicator";
import Doors from "./Doors";
import LobbyScene from "./LobbyScene";
import Boardroom from "./Boardroom";
import WelcomeReveal from "./WelcomeReveal";
import TravellingCouncil from "./TravellingCouncil";
import SceneDescriptions from "./SceneDescriptions";

import shot01 from "../../assets/backgrounds/Shot_01.webp";
import shot02 from "../../assets/backgrounds/Shot_02.webp";
import shot04 from "../../assets/backgrounds/Shot_04.webp";
import shot05 from "../../assets/backgrounds/Shot_05.webp";

/**
 * IntroViewport — the pinned "camera view".
 * Full stacking order (bottom → top):
 *   Shot_01 → Shot_02 → Shot_04 → Shot_05 → Lobby → Boardroom → Doors → Council →
 *   Welcome → Hero → Grain/Vignette → Blackout
 */
const IntroViewport = forwardRef(function IntroViewport(props, _ref) {
  const {
    viewportRef,
    shot01Ref, shot02Ref, shot04Ref, shot05Ref,
    lobbySceneRef, boardroomRef,
    doorsRef, doorLeftRef, doorRightRef, doorSeamRef,
    heroRef, scrollHintRef,
    welcomeRef, welcomeSubRef, welcomeTeaseRef, welcomeEyebrowRef,
    blackoutRef,
    councilRef, execItemRefs, execCardRefs, execSpotRefs,
    walkerRefs, boardroomLogoRef, boardroomPromptRef,
    cardHostRef,
    sceneDescRefs,
  } = props;

  return (
    <div className="intro-viewport" ref={viewportRef} data-testid="intro-viewport">
      <div className="scene-layer" ref={shot01Ref} data-testid="scene-shot-01" style={{ opacity: 1 }}>
        <img src={shot01} alt="" draggable={false} />
        <div className="scene-tint" />
      </div>
      <div className="scene-layer" ref={shot02Ref} data-testid="scene-shot-02" style={{ opacity: 0 }}>
        <img src={shot02} alt="" draggable={false} />
        <div className="scene-tint" />
      </div>
      <div className="scene-layer" ref={shot04Ref} data-testid="scene-shot-04" style={{ opacity: 0 }}>
        <img src={shot04} alt="" draggable={false} />
        <div className="scene-tint" />
      </div>
      <div className="scene-layer" ref={shot05Ref} data-testid="scene-shot-05" style={{ opacity: 0 }}>
        <img src={shot05} alt="" draggable={false} />
        <div className="scene-tint" />
      </div>

      {/* Lobby (image) & Boardroom (image) */}
      <LobbyScene ref={lobbySceneRef} />
      <Boardroom
        ref={boardroomRef}
        walkerRefs={walkerRefs}
        logoRef={boardroomLogoRef}
        promptRef={boardroomPromptRef}
      />

      {/* Doors */}
      <Doors ref={doorsRef} leftRef={doorLeftRef} rightRef={doorRightRef} seamRef={doorSeamRef} />

      {/* Portal host for dossier cards — sits above the transformed council
          layer so cards escape the parent transform and stay viewport-relative. */}
      <div
        className="exec-card-host"
        ref={cardHostRef}
        data-testid="exec-card-host"
        aria-hidden="true"
      />

      {/* Travelling council silhouettes (Scenes 1 → terrace) */}
      <TravellingCouncil
        groupRef={councilRef}
        itemRefs={execItemRefs}
        cardRefs={execCardRefs}
        spotlightRefs={execSpotRefs}
        cardHostRef={cardHostRef}
      />

      {/* Welcome overlay */}
      <WelcomeReveal
        ref={welcomeRef}
        subRef={welcomeSubRef}
        teaseRef={welcomeTeaseRef}
        eyebrowRef={welcomeEyebrowRef}
      />

      {/* Hero content */}
      <HeroContent ref={heroRef} />
      <ScrollIndicator ref={scrollHintRef} />

      {/* Scene descriptions — project intro & workflow explanations */}
      <SceneDescriptions refs={sceneDescRefs} />

      {/* Cinematic finish */}
      <div className="intro-grain" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />
      <div className="intro-blackout" ref={blackoutRef} aria-hidden="true" />
    </div>
  );
});

export default IntroViewport;
