System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, RigidBody2D, v2, Collider2D, Contact2DType, find, UITransform, Label, Animation, StateManager, GameState, _dec, _class, _crd, ccclass, property, birdControl;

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
      RigidBody2D = _cc.RigidBody2D;
      v2 = _cc.v2;
      Collider2D = _cc.Collider2D;
      Contact2DType = _cc.Contact2DType;
      find = _cc.find;
      UITransform = _cc.UITransform;
      Label = _cc.Label;
      Animation = _cc.Animation;
    }, function (_unresolved_2) {
      StateManager = _unresolved_2.StateManager;
      GameState = _unresolved_2.GameState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "4fb3b4PQ4hG35omjKppWVvd", "birdControl", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'RigidBody2D', 'v2', 'Collider2D', 'IPhysics2DContact', 'Contact2DType', 'find', 'UITransform', 'Label', 'Animation']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("birdControl", birdControl = (_dec = ccclass("birdControl"), _dec(_class = class birdControl extends Component {
        constructor(...args) {
          super(...args);
          this.scoreNode = null;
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
              this.getComponent(RigidBody2D).wakeUp(); // 手动唤醒刚体；一个刚体一段时间内没有受到外力或者碰撞等原因可能进入休眠状态

              this.scoreNode.getComponent(Label).string = "score " + (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
                error: Error()
              }), StateManager) : StateManager).getInstance().currentScore;
              this.node.setPosition(-50, 20);
              this.getComponent(Animation).play("fly");
              this.scheduleOnce(() => {
                (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
                  error: Error()
                }), StateManager) : StateManager).getInstance().gameState = (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
                  error: Error()
                }), GameState) : GameState).PLAYING;
              }, 0.1); // 应该没啥用
            }
          }, this);
        }

        start() {
          // 碰撞监听
          const collider = this.getComponent(Collider2D);
          console.log("collider:", collider);

          if (collider) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
          } // 获取score节点


          this.scoreNode = find("Canvas/score");
          const height = find("Canvas").getComponent(UITransform).height;

          if (this.scoreNode) {
            this.scoreNode.setWorldPosition(35, height - 20, 0);
          }
        }

        update(deltaTime) {}

        fly() {
          // 设置向上飞行速度，受向下重力加速度影响，自然减速上升加速下降；而不是直接setPosition设置位置
          this.getComponent(RigidBody2D).linearVelocity = v2(0, 3);
        } // 碰撞回调，决定加分、游戏结束


        onBeginContact(selfCollider, otherCollider, contact) {
          if (otherCollider.tag === 1) {
            // 加分逻辑
            (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
              error: Error()
            }), StateManager) : StateManager).getInstance().currentScore += 1;
            this.scoreNode.getComponent(Label).string = "score " + (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
              error: Error()
            }), StateManager) : StateManager).getInstance().currentScore;
            console.log("加分");
          } else {
            this.getComponent(Animation).stop();
            (_crd && StateManager === void 0 ? (_reportPossibleCrUseOfStateManager({
              error: Error()
            }), StateManager) : StateManager).getInstance().gameState = (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).GAME_OVER;
            console.log("游戏结束");
          }
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=439d1e589b827677d9bde5be38d3eae4319e9130.js.map