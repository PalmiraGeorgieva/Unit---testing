import { expect } from "chai";
import  {motorcycleRider} from "../MotorcycleRider.js";

describe("motorcycleRider Tests", () => {
    describe("licenseRestriction", () => {
        it("should return correct message for AM", () => {
            expect(motorcycleRider.licenseRestriction("AM")).to.equal(
                'Mopeds with a maximum design speed of 45 km. per hour, engine volume is no more than 50 cubic centimeters, and the minimum age is 16.'
            )
        })
        it('should return correct message for A1', () => {
            expect(motorcycleRider.licenseRestriction("A1")).to.equal(
                'Motorcycles with engine volume is no more than 125 cubic centimeters, maximum power of 11KW. and the minimum age is 16.'
            )
        })
        it('should return correct message for A2', () => {
            expect(motorcycleRider.licenseRestriction("A2")).to.equal(
                'Motorcycles with maximum power of 35KW. and the minimum age is 18.'
            )
        })
        it('should return correct message for A', () => {
            expect(motorcycleRider.licenseRestriction('A')).to.equal(
                'No motorcycle restrictions, and the minimum age is 24.'
            )
        })
        it('should throw error for invalid category', () => {
            expect(() => motorcycleRider.licenseRestriction('B')).to.throw('Invalid Information!');
            expect(() => motorcycleRider.licenseRestriction('C')).to.throw('Invalid Information!');
            expect(() => motorcycleRider.licenseRestriction(5)).to.throw('Invalid Information!')
        })
    });
    describe("motorcycleShowroom ", () => {
        it('should throw error for invalid input', () => {
            expect(() => motorcycleRider.motorcycleShowroom("notArray", 100)).to.throw('Invalid Information!');
            expect(() => motorcycleRider.motorcycleShowroom([], 100)).to.throw('Invalid Information!')
            expect(() => motorcycleRider.motorcycleShowroom([100, 200], "100")).to.throw('Invalid Information!')
            expect(() => motorcycleRider.motorcycleShowroom([100, 200], 40)).to.throw('Invalid Information!')
        });
        it('should count correctly when some engines are less or equal to max', () => {
            expect(motorcycleRider.motorcycleShowroom(["125", "250", "600"], 300)).to.equal(
                "There are 2 available motorcycles matching your criteria!"
            )
        }) ;
        it('should return 0 when none are under or equal to max', () => {
            expect(motorcycleRider.motorcycleShowroom(["400", "500"], 100)).to.equal(
                'There are 0 available motorcycles matching your criteria!'
            )
        })
    });
    describe("otherSpendings", () => {
        it('should throw error for invalid input types', () => {
            expect(() => motorcycleRider.otherSpendings("helmet", ["engine oil"], true)).to.throw('Invalid information!')
            expect(() => motorcycleRider.otherSpendings(["helmet"], "oil filter", true)).to.throw('Invalid information!')
            expect(() => motorcycleRider.otherSpendings(["helmet"], ["engine oil"], "yes")).to.throw('Invalid information!')

        });
        it('should calculate total without discount', () => {
            expect(motorcycleRider.otherSpendings(['helmet', 'jacket'], ['engine oil', 'oil filter'], false)).to.equal(
                "You spend $600.00 for equipment and consumables!"
            )
        })
        it('should calculate total with discount', () => {
            expect(motorcycleRider.otherSpendings(['helmet'], ['engine oil'], true)).to.equal(
                "You spend $243.00 for equipment and consumables with 10% discount!"
            )
        })
        it('should handle empty array correctly', () => {
            expect(motorcycleRider.otherSpendings([], [], false)).to.equal(
                "You spend $0.00 for equipment and consumables!"
            )
        })
    });
})