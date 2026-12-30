// inif: Inline If
// a library for writing simple inline conditions targeting html elements
//
//
// supported scenarios:
//
// checkbox: 
//          X:checked
//          X:unchecked
//
// select:
//          X:somevalue
//          X:!somevalue
class InifContext {
    constructor(target, condition) {
        this.target = target;
        this.condition = condition;
    }
    resolve() {
        var result;
        try {
            // Colon conditions
            // X:Y
            if (this.condition.indexOf(':') !== -1) {
                result = this.resolveColonCondition();
            }
            else {
                throw "unsopprted condition: " + this.condition;
            }
            return result;
        }
        catch (error) {
            console.log(error);
            return false;
        }
    }
    bindClassToTarget(klass) {
        this.updateTargetClass(klass);
        this.master.data('inif-master-context', this);
        this.master.on('change', function () {
            var inif = $(this).data('inif-master-context');
            inif.updateTargetClass(klass);
        });
    }
    updateTargetClass(klass) {
        var currentValue = this.resolve();
        this.target.toggleClass(klass, currentValue);
    }
    resolveColonCondition() {
        var result;
        var parts = this.condition.split(':');
        this.container = this.findContainer();
        this.master = this.findMaster(parts[0]);
        result = this.checkCondition(parts[1]);
        return result;
    }
    findContainer() {
        var container = this.target.closest('form');
        if (container.length === 0) {
            throw "can not found inif container for " + this.target;
        }
        return container;
    }
    findMaster(masterPart) {
        var masterSelector = '[name=' + masterPart + ']';
        var master = this.container.find(masterSelector);
        if (master.length === 0) {
            throw "can not found inif master for " + this.container + " with selector " + masterSelector;
        }
        return master;
    }
    checkCondition(conditionPart) {
        if (this.master.is('[type=checkbox]')) {
            var selectorCondition = ':' + conditionPart;
            return this.master.is(selectorCondition);
        }
        else if (this.master.is('select')) {
            var masterValue = this.master.val();
            var isNegetive = conditionPart[0] === '!';
            if (isNegetive) {
                conditionPart = conditionPart.substr(1);
            }
            var match = masterValue.toString() === conditionPart;
            return match != isNegetive;
        }
        else {
            throw "unsupported master type " + this.master;
        }
    }
}
;
