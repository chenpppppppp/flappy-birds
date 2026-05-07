System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, instantiate, Node, Prefab, UITransform, birdControl, StateManager, GameState, _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _descriptor3, _crd, ccclass, property, bgControl;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfbirdControl(extras) {
    _reporterNs.report("birdControl", "./birdControl", _context.meta, extras);
  }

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
      instantiate = _cc.instantiate;
      Node = _cc.Node;
      Prefab = _cc.Prefab;
      UITransform = _cc.UITransform;
    }, function (_unresolved_2) {
      birdControl = _unresolved_2.birdControl;
    }, function (_unresolved_3) {
      StateManager = _unresolved_3.StateManager;
      GameState = _unresolved_3.GameState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f6f28rWrj1BarQqPcKYoPjx", "bgControl", undefined);

      __checkObsolete__(['_decorator', 'Component', 'instantiate', 'Node', 'Prefab', 'resources', 'Sprite', 'SpriteFrame', 'UITransform']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("bgControl", bgControl = (_dec = ccclass("bgControl"), _dec2 = property(Prefab), _dec3 = property(_crd && birdControl === void 0 ? (_reportPossibleCrUseOfbirdControl({
        error: Error()
      }), birdControl) : birdControl), _dec(_class = (_class2 = class bgControl extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "speed", _descriptor, this);

          _initializerDefineProperty(this, "bgPrefab", _descriptor2, this);

          _initializerDefineProperty(this, "birdControl", _descriptor3, this);

          this.width = 0;
        }

        start() {
          // 创建一个精灵节点并设置其精灵帧
          var bg2Node = instantiate(this.bgPrefab);
          this.width = this.node.children[0].getComponent(UITransform).width;
          bg2Node.setPosition(this.width, 0); // 设置初始位置在屏幕右侧
          // 将精灵节点添加到场景中

          this.node.addChild(bg2Node); // 监听点击事件

          for (var bg of this.node.children) {
            bg.on(Node.EventType.TOUCH_START, () => {
              if ((_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
                error: Error()
              }), StateManager) : StateManager).getInstance().gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
                error: Error()
              }), GameState) : GameState).GAME_OVER) return;
              this.birdControl.fly();
            }, this);
          }
        }

        update(deltaTime) {
          if ((_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
            error: Error()
          }), StateManager) : StateManager).getInstance().gameState === (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).GAME_OVER) return; // 滚屏

          for (var bg of this.node.children) {
            bg.setPosition(bg.position.x - this.speed * deltaTime, bg.position.y); // 如果背景移出屏幕左侧，则将其移动到屏幕右侧

            if (bg.position.x <= -this.width) {
              bg.setPosition(bg.position.x + 2 * this.width, bg.position.y);
            }
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "speed", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 20;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "bgPrefab", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "birdControl", [_dec3], {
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
//# sourceMappingURL=c3e05698e9c618ecc4da333ba6e8d64c033bf4b1.js.map