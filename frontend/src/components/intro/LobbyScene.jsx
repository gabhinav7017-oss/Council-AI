import React, { forwardRef } from "react";
import lobbyImg from "../../assets/interior/lobby.png";

/**
 * LobbyScene — uses the real marble lobby image.
 * Timeline drives scale (forward push) + a subtle warm glow bloom.
 */
const LobbyScene = forwardRef(function LobbyScene(_, ref) {
  return (
    <div className="scene-layer lobby-image" ref={ref} data-testid="lobby-scene">
      <img src={lobbyImg} alt="" draggable={false} />
      <div className="scene-tint scene-tint--warm" />
    </div>
  );
});

export default LobbyScene;
