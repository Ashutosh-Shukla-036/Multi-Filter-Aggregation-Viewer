const mongoose = require('mongoose');

const RecordSchema = new mongoose.Schema({
  xnMemoDate: Date,
  departmentShortName: String,
  categoryShortName: String,
  categoryFilter: String,
  branchAlias: String,
  branchFilter: String,
  supplierAlias: String,
  supplierFilter: String,
  supplierName: String,
  supplierCity: String,
  articleNo: String,
  para1Name: String,
  printType: String, // mapped from Para2Name
  para2Index: String,
  fabric: String,
  subFabric: String,
  concept: String,
  itemId: String,
  itemMRP: Number,
  property: String,
  para3Name: String,
  para4Name: String,
  purDate: Date,
  netSlsQty: Number,
  netAmount: Number,
  netSlsCostValue: Number,
  slsExtCostValue: Number,
}, { timestamps: true });

RecordSchema.index({ categoryFilter: 1 });
RecordSchema.index({ branchFilter: 1 });
RecordSchema.index({ supplierFilter: 1 });
RecordSchema.index({ articleNo: 1 });
RecordSchema.index({ fabric: 1 });
RecordSchema.index({ concept: 1 });
RecordSchema.index({ printType: 1 });

module.exports = mongoose.model('Record', RecordSchema);
