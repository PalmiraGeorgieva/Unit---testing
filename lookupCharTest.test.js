import { assert } from "chai";
import { lookupChar } from "../lookupChar.js";

describe('lookupChar function', () => {
   describe('Invalid input test', () => {
     it('should return undefind if first parameter is not a string', () => {
        assert.isUndefined(lookupChar(123, 0));
        assert.isUndefined(lookupChar([], 0));
        assert.isUndefined(lookupChar({}, 0));
        assert.isUndefined(lookupChar(undefined, 0))
     })
     it('should return undefind if first parameter is not an intiger', () => {
        assert.isUndefined(lookupChar('test', '1'));
        assert.isUndefined(lookupChar('test', 1.5));
        assert.isUndefined(lookupChar('test', NaN));
     });
   });
   describe("Incorrect index test", () => {
    it('should return "Incorrect index" if index < 0', () => {
        assert.equal(lookupChar('test', -1), "Incorrect index")

    });
    it('should return "Incorrect index" if string.length <= index', () => {
        assert.equal(lookupChar('test', 4), "Incorrect index")
        assert.equal(lookupChar('test', 100), "Incorrect index")
        
        
    })
   });
   describe("Valid input test", () => {
    it('should return the correct character at given index', () => {
        assert.equal(lookupChar('hello', 0),'h');
        assert.equal(lookupChar('hello', 4),'0')
    });
    it('should work with single character', () => {
        assert.equal(lookupChar('A', 0), 'A')
    });
   })
})