import type { BaseEntity, PageQuery } from '#/api/common';

export interface BaseMaterialVO {
  /**
   * 物料ID
   */
  materialId: number | string;

  /**
   * 物料编码(对接ERP/采购)
   */
  materialCode: string;

  /**
   * 标准名称(如:土豆,极鲜酱油)
   */
  materialName: string;

  /**
   * 大类: 1-主食, 5-肉类, 10-蔬菜, 15-水产类, 20-蛋类, 25-豆制品,30-干货类, 35-油脂类, 40-水果类, 45-乳制品类, 99-调料/辅料
   */
  materialsType: string;

  /**
   * 标准计价单位(如:千克,升)
   */
  standardUnit: string;

  /**
   * 默认损耗率%(如去皮损耗20%)
   */
  lossRate: number;

  /**
   * 每100g/ml卡路里
   */
  calories: number;

  /**
   * 是否过敏源(0否 1是)
   */
  isAllergen: string;

  /**
   * 状态(0正常 1停用)
   */
  status: string;

  /**
   * 备注
   */
  remark: string;

}

export interface BaseMaterialForm extends BaseEntity {
  /**
   * 物料ID
   */
  materialId?: number | string;

  /**
   * 物料编码(对接ERP/采购)
   */
  materialCode?: string;

  /**
   * 标准名称(如:土豆,极鲜酱油)
   */
  materialName?: string;

  /**
   * 大类: 1-主食, 5-肉类, 10-蔬菜, 15-水产类, 20-蛋类, 25-豆制品,30-干货类, 35-油脂类, 40-水果类, 45-乳制品类, 99-调料/辅料
   */
  materialsType?: string;

  /**
   * 标准计价单位(如:千克,升)
   */
  standardUnit?: string;

  /**
   * 默认损耗率%(如去皮损耗20%)
   */
  lossRate?: number;

  /**
   * 每100g/ml卡路里
   */
  calories?: number;

  /**
   * 是否过敏源(0否 1是)
   */
  isAllergen?: string;

  /**
   * 状态(0正常 1停用)
   */
  status?: string;

  /**
   * 备注
   */
  remark?: string;

}

export interface BaseMaterialQuery extends PageQuery {
  /**
   * 物料编码(对接ERP/采购)
   */
  materialCode?: string;

  /**
   * 标准名称(如:土豆,极鲜酱油)
   */
  materialName?: string;

  /**
   * 大类: 1-主食, 5-肉类, 10-蔬菜, 15-水产类, 20-蛋类, 25-豆制品,30-干货类, 35-油脂类, 40-水果类, 45-乳制品类, 99-调料/辅料
   */
  materialsType?: string;

  /**
   * 标准计价单位(如:千克,升)
   */
  standardUnit?: string;

  /**
   * 默认损耗率%(如去皮损耗20%)
   */
  lossRate?: number;

  /**
   * 每100g/ml卡路里
   */
  calories?: number;

  /**
   * 是否过敏源(0否 1是)
   */
  isAllergen?: string;

  /**
   * 状态(0正常 1停用)
   */
  status?: string;

}
