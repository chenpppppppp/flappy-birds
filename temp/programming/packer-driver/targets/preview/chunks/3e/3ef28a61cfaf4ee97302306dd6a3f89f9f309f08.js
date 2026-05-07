System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, find, Node, UITransform, StateManager, GameState, _dec, _dec2, _class, _class2, _descriptor, _descriptor2, _crd, ccclass, property, pipeControl;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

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
      find = _cc.find;
      Node = _cc.Node;
      UITransform = _cc.UITransform;
    }, function (_unresolved_2) {
      StateManager = _unresolved_2.StateManager;
      GameState = _unresolved_2.GameState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "d3832dMllZAkZtRwd8vCJ7A", "pipeControl-001", undefined);

      __checkObsolete__(['_decorator', 'Component', 'find', 'Node', 'Prefab', 'UITransform', 'instantiate']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("pipeControl", pipeControl = (_dec = ccclass("pipeControl"), _dec2 = property(Node), _dec(_class = (_class2 = class pipeControl extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "speed", _descriptor, this);

          this.pipeInterval = 0;

          _initializerDefineProperty(this, "otherNode", _descriptor2, this);
        }

        onLoad() {
          (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
            error: Error()
          }), StateManager) : StateManager).getInstance().on("gameStateChange", () => {
            if ((_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
              error: Error()
            }), StateManager) : StateManager).getInstance().gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).START) {
              this.node.setPosition(200, Math.random() * 160 - 30); // 重置管道位置
            }
          }, this);
        }

        start() {
          this.pipeInterval = find("Canvas").getComponent(UITransform).width + this.node.children[0].getComponent(UITransform).width; // 获取管道的宽度
        }

        update(deltaTime) {
          if ((_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
            error: Error()
          }), StateManager) : StateManager).getInstance().gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).GAME_OVER) return; // 如果游戏结束则不更新管道位置

          var {
            x,
            y
          } = this.node.position; // 获取管道的初始位置
          // 如果管道移出屏幕左侧，则将其移动到屏幕右侧

          if (x <= -this.pipeInterval / 2) {
            this.node.setPosition(x + this.pipeInterval, Math.random() * 160 - 30); // y轴位置随机-30到130之间
          } else this.node.setPosition(x - this.speed * deltaTime, y);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "speed", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 50;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "otherNode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=3ef28a61cfaf4ee97302306dd6a3f89f9f309f08.js.map