import type { BaseEntity, PageQuery } from '#/api/common';

export interface RecipeStepVO {
  /**
   * 步骤ID
   */
  stepId: number | string;

  /**
   * 菜谱ID
   */
  recipeId: number | string;

  /**
   * 步骤序号(1, 2, 3...)
   */
  stepNum: number;

  /**
   * 步骤详细操作说明
   */
  instruction: string;

  /**
   * 步骤配图/视频URL
   */
  mediaUrl: string;

  /**
   * 步骤配图/视频URLUrl
   */
  mediaUrlUrl: string;
  /**
   * 智能硬件指令代码(可选,如下发给炒菜机)
   */
  machineCmd: string;

  /**
   * 火候/时间控制备注
   */
  remark: string;

}

export interface RecipeStepForm extends BaseEntity {
  /**
   * 步骤ID
   */
  stepId?: number | string;

  /**
   * 菜谱ID
   */
  recipeId?: number | string;

  /**
   * 步骤序号(1, 2, 3...)
   */
  stepNum?: number;

  /**
   * 步骤详细操作说明
   */
  instruction?: string;

  /**
   * 步骤配图/视频URL
   */
  mediaUrl?: string;

  /**
   * 智能硬件指令代码(可选,如下发给炒菜机)
   */
  machineCmd?: string;

  /**
   * 火候/时间控制备注
   */
  remark?: string;

}

export interface RecipeStepQuery extends PageQuery {
  /**
   * 菜谱ID
   */
  recipeId?: number | string;

  /**
   * 步骤序号(1, 2, 3...)
   */
  stepNum?: number;

  /**
   * 步骤详细操作说明
   */
  instruction?: string;

  /**
   * 步骤配图/视频URL
   */
  mediaUrl?: string;

  /**
   * 智能硬件指令代码(可选,如下发给炒菜机)
   */
  machineCmd?: string;

}
