System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, EventTarget, StateManager, _crd, GameState;

  _export("StateManager", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      EventTarget = _cc.EventTarget;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "0365ap7A+pKwrxF/5vGs1pg", "StateManager", undefined);

      __checkObsolete__(['EventTarget']);

      _export("GameState", GameState = /*#__PURE__*/function (GameState) {
        GameState[GameState["START"] = 0] = "START";
        GameState[GameState["PLAYING"] = 1] = "PLAYING";
        GameState[GameState["GAME_OVER"] = 2] = "GAME_OVER";
        return GameState;
      }({}));

      _export("StateManager", StateManager = class StateManager extends EventTarget {
        constructor() {
          super(); // 私有构造函数，防止外部实例化

          this.currentScore = 0;
          this._gameState = GameState.START;
        }

        static getInstance() {
          if (!StateManager.instance) {
            StateManager.instance = new StateManager();
          }

          return StateManager.instance;
        }

        get gameState() {
          return this._gameState;
        }

        set gameState(value) {
          this._gameState = value;

          if (value === GameState.START) {
            this.currentScore = 0; // 游戏开始时重置分数
          }

          this.emit("gameStateChange");
        }

      });

      StateManager.instance = void 0;

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=e1ec3b84697fa8fde302416d57b58de06948049f.js.map