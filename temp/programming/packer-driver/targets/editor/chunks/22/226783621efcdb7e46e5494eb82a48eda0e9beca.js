System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, StateManager, GameState, _dec, _class, _crd, ccclass, property, titleControl;

  function _reportPossibleCrUseOfStateManager(extras) {
    _reporterNs.report("StateManager", "./StateManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameState(extras) {
    _reporterNs.report("GameState", "./StateManager", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Node = _cc.Node;
    }, function (_unresolved_2) {
      StateManager = _unresolved_2.StateManager;
      GameState = _unresolved_2.GameState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "b777930nFdJc5QTOk8IQ2am", "titleControl", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("titleControl", titleControl = (_dec = ccclass("titleControl"), _dec(_class = class titleControl extends Component {
        onLoad() {
          (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
            error: Error()
          }), StateManager) : StateManager).getInstance().on("gameStateChange", () => this.node.active = (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
            error: Error()
          }), StateManager) : StateManager).getInstance().gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).GAME_OVER, this);
          this.node.getChildByName("Button").on(Node.EventType.TOUCH_START, () => {
            (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
              error: Error()
            }), StateManager) : StateManager).getInstance().gameState = (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).START;
          }, this);
        }

        start() {
          this.node.active = false; // 初始时隐藏标题界面
        }

        update(deltaTime) {}

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=226783621efcdb7e46e5494eb82a48eda0e9beca.js.map