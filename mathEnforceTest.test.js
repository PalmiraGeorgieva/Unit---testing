import { assert } from "chai";
import { mathEnforcer } from "../mathEnforcer.js";

describe("mathEnforcer", () => {
    describe("addFive", () => {
        it("should return undefined when input is not a number", () => {
            assert.isUndefined(mathEnforcer.addFive(""), "result must be undefined");
            assert.isUndefined(mathEnforcer.addFive([]));
            assert.isUndefined(mathEnforcer.addFive({}));
        });
        it("should return number + 5 when input is valid", () => {
            assert.equal(mathEnforcer.addFive(10), 15);
            assert.equal(mathEnforcer.addFive(-5), 0);
            assert.closeTo(mathEnforcer.addFive(0.1), 5.1, 0.01);
        });
    });

    describe("subtractTen", () => {
        it("should return undefined when input is not a number", () => {
            assert.isUndefined(mathEnforcer.subtractTen("5"));
            assert.isUndefined(mathEnforcer.subtractTen({}));
        });
        it("should subtract 10 when input is number", () => {
            assert.equal(mathEnforcer.subtractTen(10), 0);
            assert.equal(mathEnforcer.subtractTen(-5), -15);
            assert.closeTo(mathEnforcer.subtractTen(10.5), 0.5, 0.01);
        });
    });

    describe("sum", () => {
        it("should return undefined when any input is not a number", () => {
            assert.isUndefined(mathEnforcer.sum("5", 5));
            assert.isUndefined(mathEnforcer.sum(5, "5"));
            assert.isUndefined(mathEnforcer.sum([], []));
        });
        it("should return correct sum when both inputs are numbers", () => {
            assert.equal(mathEnforcer.sum(5, 10), 15);
            assert.equal(mathEnforcer.sum(-5, -5), -10);
            assert.closeTo(mathEnforcer.sum(0.1, 0.2), 0.3, 0.01);
        });
    });
});