import { assert } from "chai";
import { isOddOrEven } from "../isOddOrEven.js";
describe("main test", () => {
    it("test with no string value", () => {
        assert.equal(isOddOrEven(12234324324)),undefined, "result must be undefined";


    });
    it("test with correct value and odd length", () => {
        assert.equal(isOddOrEven("abc"), 'odd', "result must be odd")

    });
    it("test with correct value and even length", () => {
        assert.equal(isOddOrEven("abcd"), "even", "result must be even")
    });
});