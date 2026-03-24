import type { RecipeStepForm, RecipeStepQuery, RecipeStepVO } from './model';

import type { ID, IDS, PageResult } from '#/api/common';

import { commonExport } from '#/api/helper';
import { requestClient } from '#/api/request';

/**
 * 查询菜谱制作步骤列表
 * @param params
 * @returns 菜谱制作步骤列表
 */
export function recipeStepList(params?: RecipeStepQuery) {
  return requestClient.get<PageResult<RecipeStepVO>>('/sk/recipeStep/list', { params });
}

/**
 * 导出菜谱制作步骤列表
 * @param params
 * @returns 菜谱制作步骤列表
 */
export function recipeStepExport(params?: RecipeStepQuery) {
  return commonExport('/sk/recipeStep/export', params ?? {});
}

/**
 * 查询菜谱制作步骤详情
 * @param stepId
 * @returns 菜谱制作步骤详情
 */
export function recipeStepInfo(stepId: ID) {
  return requestClient.get<RecipeStepVO>(`/sk/recipeStep/${stepId}`);
}

/**
 * 新增菜谱制作步骤
 * @param data
 * @returns void
 */
export function recipeStepAdd(data: RecipeStepForm) {
  return requestClient.postWithMsg<void>('/sk/recipeStep', data);
}

/**
 * 更新菜谱制作步骤
 * @param data
 * @returns void
 */
export function recipeStepUpdate(data: RecipeStepForm) {
  return requestClient.putWithMsg<void>('/sk/recipeStep', data);
}

/**
 * 删除菜谱制作步骤
 * @param stepId
 * @returns void
 */
export function recipeStepRemove(stepId: ID | IDS) {
  return requestClient.deleteWithMsg<void>(`/sk/recipeStep/${stepId}`);
}
